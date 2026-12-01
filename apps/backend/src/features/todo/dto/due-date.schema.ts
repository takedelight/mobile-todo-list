import { type } from "arktype";

const ISO_DATE_TIME_WITH_ZONE =
  /^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}(?::\d{2}(?:\.\d+)?)?(?:Z|[+-]\d{2}:\d{2})$/;

export const IsoDueDate = type("string").narrow((value, ctx) => {
  if (!ISO_DATE_TIME_WITH_ZONE.test(value) || Number.isNaN(Date.parse(value))) {
    return ctx.mustBe("an ISO 8601 date-time with a timezone (Z or ±hh:mm)");
  }

  return true;
});
