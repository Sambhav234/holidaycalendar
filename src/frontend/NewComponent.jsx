import React, { useEffect, useRef, useState } from "react";
import {
  Alert,
  Box,
  Card,
  CardContent,
  Chip,
  CircularProgress,
  Divider,
  Stack,
  Typography,
  useTheme
} from "@mui/material";

const MONTHS = {
  january: 1,
  february: 2,
  march: 3,
  april: 4,
  may: 5,
  june: 6,
  july: 7,
  august: 8,
  september: 9,
  october: 10,
  november: 11,
  december: 12
};

const COUNTRY_ALIASES = [
  {
    aliases: ["uk", "the uk", "united kingdom", "the united kingdom", "great britain", "the great britain", "britain"],
    code: "GB",
    name: "United Kingdom"
  },
  {
    aliases: ["us", "the us", "usa", "the usa", "united states", "the united states"],
    code: "US",
    name: "United States"
  },
  { aliases: ["india"], code: "IN", name: "India" },
  { aliases: ["japan"], code: "JP", name: "Japan" },
  { aliases: ["canada"], code: "CA", name: "Canada" },
  { aliases: ["australia"], code: "AU", name: "Australia" },
  { aliases: ["germany"], code: "DE", name: "Germany" },
  { aliases: ["france"], code: "FR", name: "France" },
  { aliases: ["italy"], code: "IT", name: "Italy" },
  { aliases: ["spain"], code: "ES", name: "Spain" },
  { aliases: ["singapore"], code: "SG", name: "Singapore" },
  { aliases: ["mexico"], code: "MX", name: "Mexico" },
  {
    aliases: ["netherlands", "the netherlands"],
    code: "NL",
    name: "Netherlands"
  },
  { aliases: ["switzerland"], code: "CH", name: "Switzerland" }
];

function NewComponent(props) {
  const theme = useTheme();
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [holidays, setHolidays] = useState([]);
  const [parsedQuery, setParsedQuery] = useState(null);
  const componentLoadedCalled = useRef(false);

  function getUserQuery() {
    const query = props?.searchData?.query;
    return typeof query === "string" ? query.trim() : "";
  }

  function getCountryInfo(query) {
    const entities = Array.isArray(props?.searchData?.entities)
      ? props.searchData.entities
      : [];

    for (const entity of entities) {
      const geo = entity?.entityInfo?.geo;

      if (entity?.entityType === "LOCATION" && geo?.countryCode) {
        return {
          countryCode: geo.countryCode,
          countryName:
            geo.country ||
            entity?.entityInfo?.hdLabel ||
            entity?.word ||
            geo.countryCode
        };
      }
    }

    if (typeof query !== "string" || !query.trim()) return null;

    const text = query
      .toLowerCase()
      .replace(/[?!.,]/g, " ")
      .replace(/\s+/g, " ")
      .trim();

    for (const country of COUNTRY_ALIASES) {
      for (const alias of country.aliases) {
        const regex = new RegExp(
          `(^|\\s)${escapeRegex(alias)}(?=\\s|$)`,
          "i"
        );

        if (regex.test(text)) {
          return {
            countryCode: country.code,
            countryName: country.name
          };
        }
      }
    }

    return null;
  }

  function isQuestionQuery(query) {
    const text = query.trim().toLowerCase();

    return (
      text.startsWith("is ") ||
      text.startsWith("was ") ||
      text.startsWith("will ") ||
      text.endsWith("?")
    );
  }

  function getYear(query) {
    const text = query.toLowerCase();
    const currentYear = new Date().getFullYear();
    const yearMatch = text.match(/\b(19\d{2}|20\d{2})\b/);

    if (yearMatch) return Number(yearMatch[1]);
    if (text.includes("next year")) return currentYear + 1;
    if (text.includes("last year")) return currentYear - 1;
    if (text.includes("this year")) return currentYear;

    return currentYear;
  }

  function getMonth(query) {
    const text = query.toLowerCase().trim();

    for (const monthName in MONTHS) {
      if (text.includes(monthName)) return MONTHS[monthName];
    }

    const ordinalMonthMatch = text.match(
      /\b(1[0-2]|[1-9])(?:st|nd|rd|th)\s+month\b/
    );

    if (ordinalMonthMatch) {
      return Number(ordinalMonthMatch[1]);
    }

    const monthNumberMatch = text.match(
      /\bmonth\s+(1[0-2]|[1-9])\b/
    );

    if (monthNumberMatch) {
      return Number(monthNumberMatch[1]);
    }

    const plainMonthNumberMatch = text.match(
      /\b(1[0-2]|[1-9])\s+month\b/
    );

    if (plainMonthNumberMatch) {
      return Number(plainMonthNumberMatch[1]);
    }

    return null;
  }

  function getSpecificDate(query) {
    const text = query.toLowerCase();

    const match = text.match(
      /\b(january|february|march|april|may|june|july|august|september|october|november|december)\s+(\d{1,2})(?:st|nd|rd|th)?\b/
    );

    if (!match) {
      return { month: null, day: null };
    }

    return {
      month: MONTHS[match[1]],
      day: Number(match[2])
    };
  }

  function getRelativeMonth(query) {
    const text = query.toLowerCase();
    const now = new Date();

    if (text.includes("next month")) {
      let month = now.getMonth() + 2;
      let year = now.getFullYear();

      if (month > 12) {
        month = 1;
        year++;
      }

      return { month, year };
    }

    if (text.includes("this month")) {
      return {
        month: now.getMonth() + 1,
        year: now.getFullYear()
      };
    }

    return null;
  }

  function isHolidayQuery(query) {
    const text = query.toLowerCase().trim();

    return (
      text.includes("holiday") ||
      text.includes("holidays") ||
      text.includes("public holiday") ||
      text.includes("public holidays")
    );
  }

  function isDateQuery(query, specificDate) {
    const text = query.toLowerCase().trim();

    return (
      specificDate.month !== null &&
      specificDate.day !== null &&
      (text.includes("holiday") || text.includes("holidays"))
    );
  }

  function isValidHolidayQuery(query, countryInfo, month) {
    if (!isHolidayQuery(query)) return false;
    if (!countryInfo) return false;

    if (
      month !== null &&
      (month < 1 || month > 12)
    ) {
      return false;
    }

    return true;
  }

  function parseQuery(query, countryInfo) {
    const specificDate = getSpecificDate(query);
    const relativeMonth = getRelativeMonth(query);

    let year = getYear(query);
    let month = getMonth(query);
    let day = specificDate.day;

    if (specificDate.month !== null) {
      month = specificDate.month;
    }

    if (relativeMonth) {
      month = relativeMonth.month;
      year = relativeMonth.year;
    }

    return {
      query,
      countryCode: countryInfo.countryCode,
      countryName: countryInfo.countryName,
      year,
      month,
      day,
      isDateQuery: isDateQuery(query, specificDate),
      isQuestionQuery: isQuestionQuery(query)
    };
  }

  async function fetchHolidays(countryCode, year) {
    const url =
      `https://date.nager.at/api/v4/Holidays/${countryCode}/${year}`;

    const response = await fetch(url, {
      method: "GET",
      headers: {
        Accept: "application/json"
      }
    });

    if (response.status === 204) return [];

    if (!response.ok) {
      throw new Error(
        `Nager.Date API returned HTTP ${response.status}.`
      );
    }

    const text = await response.text();

    if (!text.trim()) return [];

    let data;

    try {
      data = JSON.parse(text);
    } catch {
      throw new Error(
        "Nager.Date returned invalid JSON."
      );
    }

    if (!Array.isArray(data)) {
      throw new Error(
        "Unexpected Nager.Date response format."
      );
    }

    return data;
  }

  function filterByMonth(data, month) {
    return data.filter(holiday => {
      if (!holiday?.date) return false;

      const parts = holiday.date.split("-");

      if (parts.length !== 3) return false;

      return Number(parts[1]) === month;
    });
  }

  function findHolidayByDate(data, year, month, day) {
    const targetDate =
      `${year}-${String(month).padStart(2, "0")}-${String(day).padStart(2, "0")}`;

    return data.find(
      holiday => holiday?.date === targetDate
    );
  }

  function isValidDate(year, month, day) {
    const date = new Date(year, month - 1, day);

    return (
      date.getFullYear() === year &&
      date.getMonth() === month - 1 &&
      date.getDate() === day
    );
  }

  useEffect(() => {
    let cancelled = false;

    async function loadHolidays() {
      try {
        setLoading(true);
        setError("");
        setHolidays([]);
        setParsedQuery(null);

        const query = getUserQuery();

        if (!query) {
          throw new Error(
            "Please Enter Valid Query"
          );
        }

        const countryInfo =
          getCountryInfo(query);

        const specificDate =
          getSpecificDate(query);

        const month =
          getMonth(query);

        if (
          !isValidHolidayQuery(
            query,
            countryInfo,
            month
          )
        ) {
          throw new Error(
            "Please Enter Valid Query"
          );
        }

        const parsed =
          parseQuery(
            query,
            countryInfo
          );

        setParsedQuery(parsed);

        if (parsed.isDateQuery) {
          if (
            !isValidDate(
              parsed.year,
              parsed.month,
              parsed.day
            )
          ) {
            throw new Error(
              `${getMonthName(parsed.month)} ${parsed.day}, ${parsed.year} is not a valid date.`
            );
          }
        }

        const data =
          await fetchHolidays(
            parsed.countryCode,
            parsed.year
          );

        if (cancelled) return;

        if (parsed.isDateQuery) {
          const holiday =
            findHolidayByDate(
              data,
              parsed.year,
              parsed.month,
              parsed.day
            );

          setHolidays(
            holiday ? [holiday] : []
          );
        } else if (parsed.month !== null) {
          setHolidays(
            filterByMonth(
              data,
              parsed.month
            )
          );
        } else {
          setHolidays(data);
        }

        setLoading(false);
      } catch (err) {
        console.error(
          "Holiday Calendar Error:",
          err
        );

        if (cancelled) return;

        setLoading(false);
        setError(
          err?.message ||
          "Please Enter Valid Query"
        );
      }
    }

    loadHolidays();

    return () => {
      cancelled = true;
    };
  }, [props?.searchData]);

  useEffect(() => {
    if (
      !loading &&
      !componentLoadedCalled.current
    ) {
      componentLoadedCalled.current = true;

      props?.messageHandlers?.componentLoaded();
    }
  }, [loading, props?.messageHandlers]);

  if (loading) {
    return (
      <Box
        sx={{
          p: 3,
          display: "flex",
          justifyContent: "center"
        }}
      >
        <Stack
          spacing={1.5}
          alignItems="center"
        >
          <CircularProgress size={28} />

          <Typography
            variant="body2"
            color="text.secondary"
          >
            Loading holidays...
          </Typography>
        </Stack>
      </Box>
    );
  }

  if (
    error === "Please Enter Valid Query"
  ) {
    return (
      <Card
        sx={{
          borderRadius: 2,
          border:
            `1px solid ${theme.palette.divider}`,
          boxShadow: "none",
          backgroundColor:
            theme.palette.background.paper
        }}
      >
        <CardContent sx={{ p: 3 }}>
          <Typography
            variant="h6"
            fontWeight={700}
            color="text.primary"
          >
            Please Enter Valid Query
          </Typography>

          <Typography
            variant="body2"
            color="text.secondary"
            sx={{
              mt: 0.75,
              mb: 2
            }}
          >
            Try a query such as:
          </Typography>

          <Stack spacing={0.75}>
            <ExampleQuery>
              Holidays in India 2026
            </ExampleQuery>

            <ExampleQuery>
              Is December 25 a holiday in the UK?
            </ExampleQuery>

            <ExampleQuery>
              Holidays in 7th month in UK 2026
            </ExampleQuery>
          </Stack>
        </CardContent>
      </Card>
    );
  }

  if (error) {
    return (
      <Alert
        severity="error"
        sx={{
          borderRadius: 2
        }}
      >
        {error}
      </Alert>
    );
  }

  if (
    parsedQuery?.isQuestionQuery &&
    parsedQuery?.isDateQuery &&
    holidays.length === 0
  ) {
    return (
      <Box>
        <Header
          parsedQuery={parsedQuery}
        />

        <Card
          sx={{
            mt: 2,
            borderRadius: 2,
            border:
              `1px solid ${theme.palette.error.main}`,
            boxShadow: "none",
            backgroundColor:
              theme.palette.mode === "dark"
                ? "rgba(211, 47, 47, 0.10)"
                : "rgba(211, 47, 47, 0.04)"
          }}
        >
          <CardContent sx={{ p: 2.5 }}>
            <Typography
              variant="h4"
              fontWeight={800}
              color="error.main"
            >
              NO
            </Typography>

            <Typography
              variant="body1"
              fontWeight={600}
              color="text.primary"
              sx={{ mt: 0.5 }}
            >
              No results found.
            </Typography>

            <Typography
              variant="body2"
              color="text.secondary"
              sx={{ mt: 1 }}
            >
              {getMonthName(
                parsedQuery.month
              )}{" "}
              {parsedQuery.day},{" "}
              {parsedQuery.year} is not listed
              as a public holiday in{" "}
              {parsedQuery.countryName}.
            </Typography>
          </CardContent>
        </Card>
      </Box>
    );
  }

  if (holidays.length === 0) {
    return (
      <Card
        sx={{
          borderRadius: 2,
          border:
            `1px solid ${theme.palette.divider}`,
          boxShadow: "none",
          backgroundColor:
            theme.palette.background.paper
        }}
      >
        <CardContent sx={{ p: 3 }}>
          <Typography
            variant="h6"
            fontWeight={700}
            color="text.primary"
          >
            No holidays found
          </Typography>

          <Typography
            variant="body2"
            color="text.secondary"
            sx={{ mt: 0.5 }}
          >
            No public holidays match your query.
          </Typography>
        </CardContent>
      </Card>
    );
  }

  return (
    <Box
      sx={{
        width: "100%",
        boxSizing: "border-box",
        backgroundColor:
          theme.palette.background.default,
        color:
          theme.palette.text.primary
      }}
    >
      <Header
        parsedQuery={parsedQuery}
      />

      {parsedQuery?.isQuestionQuery && (
        <Card
          sx={{
            mt: 2,
            borderRadius: 2,
            border:
              `1px solid ${theme.palette.success.main}`,
            boxShadow: "none",
            backgroundColor:
              theme.palette.mode === "dark"
                ? "rgba(46, 125, 50, 0.10)"
                : "rgba(46, 125, 50, 0.04)"
          }}
        >
          <CardContent sx={{ p: 2 }}>
            <Typography
              variant="h4"
              fontWeight={800}
              color="success.main"
              sx={{ lineHeight: 1 }}
            >
              YES
            </Typography>

            <Typography
              variant="body2"
              color="text.secondary"
              sx={{ mt: 0.75 }}
            >
              This date is a public holiday in{" "}
              {parsedQuery.countryName}.
            </Typography>
          </CardContent>
        </Card>
      )}

      <Box
        sx={{
          display: "grid",
          gridTemplateColumns: {
            xs: "1fr",
            md: parsedQuery?.month
              ? "minmax(0, 1fr) 270px"
              : "1fr"
          },
          gap: 2,
          mt: 2
        }}
      >
        <Box>
          <Stack
            direction="row"
            justifyContent="space-between"
            alignItems="end"
            sx={{ mb: 1.5 }}
          >
            <Box>
              <Typography
                variant="h6"
                fontWeight={700}
                color="text.primary"
              >
                {parsedQuery.month
                  ? `${getMonthName(
                      parsedQuery.month
                    )} ${parsedQuery.year}`
                  : `Public Holidays ${parsedQuery.year}`}
              </Typography>

              <Typography
                variant="body2"
                color="text.secondary"
              >
                {holidays.length}{" "}
                {holidays.length === 1
                  ? "holiday"
                  : "holidays"}
              </Typography>
            </Box>
          </Stack>

          <Stack spacing={1}>
            {holidays.map(
              (holiday, index) => (
                <HolidayCard
                  key={
                    `${holiday.date}-${index}`
                  }
                  holiday={holiday}
                />
              )
            )}
          </Stack>
        </Box>

        {parsedQuery.month && (
          <MiniCalendar
            year={parsedQuery.year}
            month={parsedQuery.month}
            holidays={holidays}
          />
        )}
      </Box>
    </Box>
  );
}


function Header({
  parsedQuery
}) {
  if (!parsedQuery) return null;

  return (
    <Box>
      <Typography
        variant="h5"
        fontWeight={700}
        color="text.primary"
      >
        Holiday Calendar
      </Typography>

      <Typography
        variant="body2"
        color="text.secondary"
        sx={{ mt: 0.4 }}
      >
        {parsedQuery.countryName}
        {" · "}
        {parsedQuery.year}
        {parsedQuery.month
          ? ` · ${getMonthName(
              parsedQuery.month
            )}`
          : ""}
      </Typography>

      <Stack
        direction="row"
        sx={{
          mt: 1.5,
          flexWrap: "wrap",
          gap: 0.75
        }}
      >
        <Chip
          size="small"
          label={
            parsedQuery.countryCode
          }
          variant="outlined"
        />

        <Chip
          size="small"
          label={
            parsedQuery.month
              ? getMonthName(
                  parsedQuery.month
                )
              : "Full year"
          }
          variant="outlined"
        />

        {parsedQuery.day && (
          <Chip
            size="small"
            label={
              `Day ${parsedQuery.day}`
            }
            variant="outlined"
          />
        )}
      </Stack>

      <Divider sx={{ mt: 2 }} />
    </Box>
  );
}


function HolidayCard({
  holiday
}) {
  const theme = useTheme();

  const {
    month,
    day
  } = getDateParts(
    holiday?.date
  );

  return (
    <Card
      sx={{
        borderRadius: 2,
        border:
          `1px solid ${theme.palette.divider}`,
        boxShadow: "none",
        backgroundColor:
          theme.palette.background.paper,
        transition:
          "border-color 0.15s ease",

        "&:hover": {
          borderColor:
            theme.palette.primary.main
        }
      }}
    >
      <CardContent sx={{ p: 1.75 }}>
        <Stack
          direction="row"
          spacing={1.75}
          alignItems="center"
        >
          <Box
            sx={{
              width: 58,
              minWidth: 58,
              textAlign: "center",
              border:
                `1px solid ${theme.palette.divider}`,
              borderRadius: 1.5,
              py: 0.75,
              backgroundColor:
                theme.palette.action.hover
            }}
          >
            <Typography
              variant="caption"
              fontWeight={700}
              color="primary.main"
            >
              {getMonthShort(month)}
            </Typography>

            <Typography
              variant="h5"
              fontWeight={700}
              color="text.primary"
              sx={{ lineHeight: 1.1 }}
            >
              {day}
            </Typography>
          </Box>

          <Box
            sx={{
              minWidth: 0,
              flex: 1
            }}
          >
            <Typography
              variant="subtitle1"
              fontWeight={700}
              color="text.primary"
              sx={{ lineHeight: 1.25 }}
            >
              {holiday?.name ||
                holiday?.localName ||
                "Public Holiday"}
            </Typography>

            <Typography
              variant="body2"
              color="text.secondary"
              sx={{ mt: 0.35 }}
            >
              {formatDate(
                holiday?.date
              )}
            </Typography>

            <Stack
              direction="row"
              sx={{
                mt: 0.75,
                flexWrap: "wrap",
                gap: 0.6
              }}
            >
              {typeof holiday?.nationalHoliday ===
                "boolean" && (
                <Chip
                  size="small"
                  label={
                    holiday.nationalHoliday
                      ? "National"
                      : "Regional"
                  }
                  sx={{
                    height: 22,
                    fontSize: 11,
                    fontWeight: 600
                  }}
                />
              )}

              {Array.isArray(
                holiday?.holidayTypes
              ) &&
                holiday.holidayTypes
                  .slice(0, 2)
                  .map(
                    (type, index) => (
                      <Chip
                        key={
                          `${type}-${index}`
                        }
                        size="small"
                        variant="outlined"
                        label={type}
                        sx={{
                          height: 22,
                          fontSize: 11
                        }}
                      />
                    )
                  )}
            </Stack>
          </Box>
        </Stack>

        {Array.isArray(
          holiday?.subdivisionCodes
        ) &&
          holiday.subdivisionCodes.length >
            0 && (
            <>
              <Divider sx={{ my: 1.25 }} />

              <Typography
                variant="caption"
                color="text.secondary"
              >
                Applicable regions:{" "}
                {holiday.subdivisionCodes.join(
                  ", "
                )}
              </Typography>
            </>
          )}
      </CardContent>
    </Card>
  );
}


function MiniCalendar({
  year,
  month,
  holidays
}) {
  const theme = useTheme();

  const holidayDays = new Set(
    holidays
      .map(
        holiday =>
          getDateParts(
            holiday?.date
          ).day
      )
      .filter(
        day => day !== null
      )
  );

  const today = new Date();

  const isCurrentMonth =
    today.getFullYear() === year &&
    today.getMonth() + 1 === month;

  const firstDay =
    new Date(
      year,
      month - 1,
      1
    ).getDay();

  const daysInMonth =
    new Date(
      year,
      month,
      0
    ).getDate();

  const cells = [];

  for (
    let i = 0;
    i < firstDay;
    i++
  ) {
    cells.push(
      <Box
        key={`empty-${i}`}
        sx={{ height: 30 }}
      />
    );
  }

  for (
    let day = 1;
    day <= daysInMonth;
    day++
  ) {
    const isHoliday =
      holidayDays.has(day);

    const isToday =
      isCurrentMonth &&
      today.getDate() === day;

    cells.push(
      <Box
        key={day}
        sx={{
          height: 30,
          display: "flex",
          alignItems: "center",
          justifyContent: "center"
        }}
      >
        <Box
          sx={{
            width: 27,
            height: 27,
            borderRadius: "50%",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            fontSize: 12,
            fontWeight:
              isHoliday || isToday
                ? 700
                : 400,
            backgroundColor:
              isHoliday
                ? theme.palette.primary.main
                : "transparent",
            color:
              isHoliday
                ? theme.palette.primary.contrastText
                : theme.palette.text.primary,
            border:
              isToday && !isHoliday
                ? `1.5px solid ${theme.palette.primary.main}`
                : "none"
          }}
        >
          {day}
        </Box>
      </Box>
    );
  }

  return (
    <Card
      sx={{
        borderRadius: 2,
        border:
          `1px solid ${theme.palette.divider}`,
        boxShadow: "none",
        backgroundColor:
          theme.palette.background.paper,
        alignSelf: "start",
        position: {
          md: "sticky"
        },
        top: {
          md: 12
        }
      }}
    >
      <CardContent sx={{ p: 1.75 }}>
        <Stack
          direction="row"
          justifyContent="space-between"
          alignItems="center"
          sx={{ mb: 1.5 }}
        >
          <Typography
            variant="subtitle2"
            fontWeight={700}
            color="text.primary"
          >
            {getMonthName(month)}
          </Typography>

          <Typography
            variant="caption"
            color="text.secondary"
          >
            {year}
          </Typography>
        </Stack>

        <Box
          sx={{
            display: "grid",
            gridTemplateColumns:
              "repeat(7, 1fr)",
            mb: 0.5
          }}
        >
          {[
            "S",
            "M",
            "T",
            "W",
            "T",
            "F",
            "S"
          ].map(
            (day, index) => (
              <Typography
                key={
                  `${day}-${index}`
                }
                variant="caption"
                align="center"
                color="text.secondary"
                fontWeight={600}
              >
                {day}
              </Typography>
            )
          )}
        </Box>

        <Box
          sx={{
            display: "grid",
            gridTemplateColumns:
              "repeat(7, 1fr)"
          }}
        >
          {cells}
        </Box>

        <Divider sx={{ my: 1.25 }} />

        <Stack
          direction="row"
          spacing={1.5}
        >
          <Stack
            direction="row"
            spacing={0.5}
            alignItems="center"
          >
            <Box
              sx={{
                width: 7,
                height: 7,
                borderRadius: "50%",
                backgroundColor:
                  theme.palette.primary.main
              }}
            />

            <Typography
              variant="caption"
              color="text.secondary"
            >
              Holiday
            </Typography>
          </Stack>

          <Stack
            direction="row"
            spacing={0.5}
            alignItems="center"
          >
            <Box
              sx={{
                width: 7,
                height: 7,
                borderRadius: "50%",
                border:
                  `1px solid ${theme.palette.primary.main}`
              }}
            />

            <Typography
              variant="caption"
              color="text.secondary"
            >
              Today
            </Typography>
          </Stack>
        </Stack>
      </CardContent>
    </Card>
  );
}


function ExampleQuery({
  children
}) {
  const theme = useTheme();

  return (
    <Box
      sx={{
        px: 1.25,
        py: 0.8,
        borderRadius: 1,
        backgroundColor:
          theme.palette.action.hover,
        border:
          `1px solid ${theme.palette.divider}`,
        color:
          theme.palette.text.secondary,
        fontSize: 13
      }}
    >
      {children}
    </Box>
  );
}


function getDateParts(
  dateString
) {
  if (!dateString) {
    return {
      year: null,
      month: null,
      day: null
    };
  }

  const parts =
    dateString
      .split("-")
      .map(Number);

  if (parts.length !== 3) {
    return {
      year: null,
      month: null,
      day: null
    };
  }

  return {
    year: parts[0],
    month: parts[1],
    day: parts[2]
  };
}


function getMonthShort(month) {
  const names = [
    "",
    "JAN",
    "FEB",
    "MAR",
    "APR",
    "MAY",
    "JUN",
    "JUL",
    "AUG",
    "SEP",
    "OCT",
    "NOV",
    "DEC"
  ];

  return names[month] || "";
}


function getMonthName(month) {
  const names = [
    "",
    "January",
    "February",
    "March",
    "April",
    "May",
    "June",
    "July",
    "August",
    "September",
    "October",
    "November",
    "December"
  ];

  return names[month] || "";
}


function formatDate(dateString) {
  if (!dateString) return "";

  const parts =
    dateString
      .split("-")
      .map(Number);

  if (parts.length !== 3) {
    return dateString;
  }

  const [
    year,
    month,
    day
  ] = parts;

  const date =
    new Date(
      year,
      month - 1,
      day
    );

  return date.toLocaleDateString(
    undefined,
    {
      weekday: "long",
      year: "numeric",
      month: "long",
      day: "numeric"
    }
  );
}


function escapeRegex(text) {
  return text.replace(
    /[.*+?^${}()|[\]\\]/g,
    "\\$&"
  );
}


export default NewComponent;