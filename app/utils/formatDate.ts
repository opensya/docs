import dayjs from "dayjs";
import localizedFormat from "dayjs/plugin/localizedFormat";
import utc from "dayjs/plugin/utc";

import "dayjs/locale/en-gb";
import "dayjs/locale/fr";
import "dayjs/locale/pt";
import "dayjs/locale/pt-br";

dayjs.extend(localizedFormat);
dayjs.extend(utc);

const dateOnlyPattern = /^\d{4}-\d{2}-\d{2}$/;

export function createDateFormatter(locale: string) {
  const dayjsLocale = locale.toLowerCase().replaceAll("_", "-");
  const relativeDay = new Intl.RelativeTimeFormat(dayjsLocale, {
    numeric: "auto",
  });

  return function formatDate(
    value: string,
    now = new Date(),
  ): string | undefined {
    if (dateOnlyPattern.test(value)) {
      const date = dayjs.utc(value).locale(dayjsLocale);
      return date.isValid() && date.format("YYYY-MM-DD") === value
        ? date.format("ll")
        : undefined;
    }

    const date = dayjs(value).locale(dayjsLocale);
    if (!date.isValid()) return;

    const today = dayjs(now).startOf("day");
    const dayOffset = date.startOf("day").diff(today, "day");
    const time = date.format("HH:mm");

    if (dayOffset === 0) return time;

    if (dayOffset === -1 || dayOffset === -2) {
      return `${relativeDay.format(dayOffset, "day")} ${time}`;
    }

    return date.format("ll HH:mm");
  };
}
