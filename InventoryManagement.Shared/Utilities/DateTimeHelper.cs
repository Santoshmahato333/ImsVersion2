namespace InventoryManagement.Shared.Utilities;

/// <summary>
/// DateTime utility methods
/// </summary>
public static class DateTimeHelper
{
    /// <summary>
    /// Get the start of the day
    /// </summary>
    public static DateTime StartOfDay(DateTime date)
    {
        return date.Date;
    }

    /// <summary>
    /// Get the end of the day
    /// </summary>
    public static DateTime EndOfDay(DateTime date)
    {
        return date.Date.AddDays(1).AddTicks(-1);
    }

    /// <summary>
    /// Get the start of the month
    /// </summary>
    public static DateTime StartOfMonth(DateTime date)
    {
        return new DateTime(date.Year, date.Month, 1);
    }

    /// <summary>
    /// Get the end of the month
    /// </summary>
    public static DateTime EndOfMonth(DateTime date)
    {
        return StartOfMonth(date).AddMonths(1).AddTicks(-1);
    }

    /// <summary>
    /// Check if date is in range
    /// </summary>
    public static bool IsInRange(DateTime date, DateTime start, DateTime end)
    {
        return date >= start && date <= end;
    }

    /// <summary>
    /// Get business days between two dates
    /// </summary>
    public static int GetBusinessDays(DateTime start, DateTime end)
    {
        int businessDays = 0;
        for (var date = start; date <= end; date = date.AddDays(1))
        {
            if (date.DayOfWeek != DayOfWeek.Saturday && date.DayOfWeek != DayOfWeek.Sunday)
                businessDays++;
        }
        return businessDays;
    }
}
