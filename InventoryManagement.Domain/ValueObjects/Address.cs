namespace InventoryManagement.Domain.ValueObjects;

/// <summary>
/// Value object representing an address
/// </summary>
public class Address
{
    public string Street { get; private set; } = string.Empty;
    public string City { get; private set; } = string.Empty;
    public string State { get; private set; } = string.Empty;
    public string Country { get; private set; } = string.Empty;
    public string PostalCode { get; private set; } = string.Empty;

    private Address() { }

    public Address(string street, string city, string state, string country, string postalCode)
    {
        Street = street;
        City = city;
        State = state;
        Country = country;
        PostalCode = postalCode;
    }

    public override string ToString()
    {
        return $"{Street}, {City}, {State}, {Country} {PostalCode}";
    }

    protected bool Equals(Address other)
    {
        return Street == other.Street && 
               City == other.City && 
               State == other.State && 
               Country == other.Country && 
               PostalCode == other.PostalCode;
    }

    public override bool Equals(object? obj)
    {
        if (ReferenceEquals(null, obj)) return false;
        if (ReferenceEquals(this, obj)) return true;
        if (obj.GetType() != this.GetType()) return false;
        return Equals((Address)obj);
    }

    public override int GetHashCode()
    {
        return HashCode.Combine(Street, City, State, Country, PostalCode);
    }
}
