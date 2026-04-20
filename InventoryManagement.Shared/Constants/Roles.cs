namespace InventoryManagement.Shared.Constants;

/// <summary>
/// User role constants
/// </summary>
public static class Roles
{
    public const string Admin = "Admin";
    public const string Manager = "Manager";
    public const string Staff = "Staff";
    public const string SystemAdmin = "SystemAdmin";
    
    public static readonly string[] AllRoles = { Admin, Manager, Staff, SystemAdmin };
    public static readonly string[] ManagerAndAbove = { Admin, Manager, SystemAdmin };
    public static readonly string[] AdminOnly = { Admin, SystemAdmin };
}
