using InventoryManagement.Domain.Entities;
using Microsoft.EntityFrameworkCore;
using Microsoft.EntityFrameworkCore.Metadata.Builders;

namespace InventoryManagement.Infrastructure.Configurations;

public class SalesOrderConfiguration : IEntityTypeConfiguration<SalesOrder>
{
    public void Configure(EntityTypeBuilder<SalesOrder> builder)
    {
        builder.ToTable("SalesOrders");
        
        builder.HasKey(so => so.Id);
        
        builder.Property(so => so.OrderNumber)
            .IsRequired()
            .HasMaxLength(50);
        
        builder.HasIndex(so => so.OrderNumber)
            .IsUnique();
        
        builder.Property(so => so.TotalAmount)
            .HasPrecision(18, 2);
        
        builder.Property(so => so.TaxAmount)
            .HasPrecision(18, 2);
        
        builder.Property(so => so.ShippingCost)
            .HasPrecision(18, 2);
        
        builder.Property(so => so.Discount)
            .HasPrecision(18, 2);
        
        builder.Property(so => so.Notes)
            .HasMaxLength(1000);
        
        builder.Property(so => so.ShippingAddress)
            .HasMaxLength(500);
        
        builder.Property(so => so.BillingAddress)
            .HasMaxLength(500);
        
        // Relationships
        builder.HasOne(so => so.Customer)
            .WithMany(c => c.SalesOrders)
            .HasForeignKey(so => so.CustomerId)
            .OnDelete(DeleteBehavior.Restrict);
        
        builder.HasMany(so => so.Items)
            .WithOne(soi => soi.SalesOrder)
            .HasForeignKey(soi => soi.SalesOrderId)
            .OnDelete(DeleteBehavior.Cascade);
    }
}
