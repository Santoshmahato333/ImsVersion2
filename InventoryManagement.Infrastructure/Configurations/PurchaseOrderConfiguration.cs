using InventoryManagement.Domain.Entities;
using Microsoft.EntityFrameworkCore;
using Microsoft.EntityFrameworkCore.Metadata.Builders;

namespace InventoryManagement.Infrastructure.Configurations;

public class PurchaseOrderConfiguration : IEntityTypeConfiguration<PurchaseOrder>
{
    public void Configure(EntityTypeBuilder<PurchaseOrder> builder)
    {
        builder.ToTable("PurchaseOrders");
        
        builder.HasKey(po => po.Id);
        
        builder.Property(po => po.OrderNumber)
            .IsRequired()
            .HasMaxLength(50);
        
        builder.HasIndex(po => po.OrderNumber)
            .IsUnique();
        
        builder.Property(po => po.TotalAmount)
            .HasPrecision(18, 2);
        
        builder.Property(po => po.TaxAmount)
            .HasPrecision(18, 2);
        
        builder.Property(po => po.ShippingCost)
            .HasPrecision(18, 2);
        
        builder.Property(po => po.Discount)
            .HasPrecision(18, 2);
        
        builder.Property(po => po.Notes)
            .HasMaxLength(1000);
        
        // Relationships
        builder.HasOne(po => po.Supplier)
            .WithMany(s => s.PurchaseOrders)
            .HasForeignKey(po => po.SupplierId)
            .OnDelete(DeleteBehavior.Restrict);
        
        builder.HasMany(po => po.Items)
            .WithOne(poi => poi.PurchaseOrder)
            .HasForeignKey(poi => poi.PurchaseOrderId)
            .OnDelete(DeleteBehavior.Cascade);
    }
}
