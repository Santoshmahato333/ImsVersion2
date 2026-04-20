using System.Linq.Expressions;

namespace InventoryManagement.Shared.Extensions;

/// <summary>
/// Extension methods for IQueryable
/// </summary>
public static class IQueryableExtensions
{
    /// <summary>
    /// Apply pagination to a query
    /// </summary>
    public static IQueryable<T> Paginate<T>(this IQueryable<T> query, int pageNumber, int pageSize)
    {
        return query
            .Skip((pageNumber - 1) * pageSize)
            .Take(pageSize);
    }

    /// <summary>
    /// Apply conditional filtering
    /// </summary>
    public static IQueryable<T> WhereIf<T>(this IQueryable<T> query, bool condition, Expression<Func<T, bool>> predicate)
    {
        return condition ? query.Where(predicate) : query;
    }

    /// <summary>
    /// Apply ordering based on property name
    /// </summary>
    public static IQueryable<T> OrderByProperty<T>(this IQueryable<T> query, string propertyName, bool descending = false)
    {
        var entityType = typeof(T);
        var propertyInfo = entityType.GetProperty(propertyName);
        
        if (propertyInfo == null)
            return query;

        var parameter = Expression.Parameter(entityType, "x");
        var property = Expression.Property(parameter, propertyInfo);
        var lambda = Expression.Lambda(property, parameter);

        var methodName = descending ? "OrderByDescending" : "OrderBy";
        var resultExpression = Expression.Call(
            typeof(Queryable),
            methodName,
            new Type[] { entityType, propertyInfo.PropertyType },
            query.Expression,
            Expression.Quote(lambda));

        return query.Provider.CreateQuery<T>(resultExpression);
    }
}
