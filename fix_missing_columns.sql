-- Create EF Migrations History table if it doesn't exist
IF NOT EXISTS (SELECT * FROM INFORMATION_SCHEMA.TABLES WHERE TABLE_NAME = '__EFMigrationsHistory')
BEGIN
    CREATE TABLE [__EFMigrationsHistory] (
        [MigrationId] nvarchar(150) NOT NULL,
        [ProductVersion] nvarchar(32) NOT NULL,
        CONSTRAINT [PK___EFMigrationsHistory] PRIMARY KEY ([MigrationId])
    )
    PRINT 'Created __EFMigrationsHistory table'
END

-- Mark InitialCreate as applied
IF NOT EXISTS (SELECT 1 FROM [__EFMigrationsHistory] WHERE [MigrationId] = '20260216161926_InitialCreate')
BEGIN
    INSERT INTO [__EFMigrationsHistory] ([MigrationId], [ProductVersion]) VALUES ('20260216161926_InitialCreate', '8.0.0')
    PRINT 'Inserted InitialCreate migration record'
END

-- Mark AddMissingColumns as applied
IF NOT EXISTS (SELECT 1 FROM [__EFMigrationsHistory] WHERE [MigrationId] = '20260310101230_AddMissingColumns')
BEGIN
    INSERT INTO [__EFMigrationsHistory] ([MigrationId], [ProductVersion]) VALUES ('20260310101230_AddMissingColumns', '8.0.0')
    PRINT 'Inserted AddMissingColumns migration record'
END

-- ===================== Categories =====================
IF NOT EXISTS (SELECT 1 FROM INFORMATION_SCHEMA.COLUMNS WHERE TABLE_NAME='Categories' AND COLUMN_NAME='CreatedBy')
BEGIN
    ALTER TABLE [Categories] ADD [CreatedBy] nvarchar(max) NULL
    PRINT 'Added Categories.CreatedBy'
END

IF NOT EXISTS (SELECT 1 FROM INFORMATION_SCHEMA.COLUMNS WHERE TABLE_NAME='Categories' AND COLUMN_NAME='UpdatedBy')
BEGIN
    ALTER TABLE [Categories] ADD [UpdatedBy] nvarchar(max) NULL
    PRINT 'Added Categories.UpdatedBy'
END

IF NOT EXISTS (SELECT 1 FROM INFORMATION_SCHEMA.COLUMNS WHERE TABLE_NAME='Categories' AND COLUMN_NAME='ParentCategoryId')
BEGIN
    ALTER TABLE [Categories] ADD [ParentCategoryId] int NULL
    PRINT 'Added Categories.ParentCategoryId'
END

-- ===================== Products =====================
IF NOT EXISTS (SELECT 1 FROM INFORMATION_SCHEMA.COLUMNS WHERE TABLE_NAME='Products' AND COLUMN_NAME='CreatedBy')
BEGIN
    ALTER TABLE [Products] ADD [CreatedBy] nvarchar(max) NULL
    PRINT 'Added Products.CreatedBy'
END

IF NOT EXISTS (SELECT 1 FROM INFORMATION_SCHEMA.COLUMNS WHERE TABLE_NAME='Products' AND COLUMN_NAME='UpdatedBy')
BEGIN
    ALTER TABLE [Products] ADD [UpdatedBy] nvarchar(max) NULL
    PRINT 'Added Products.UpdatedBy'
END

IF NOT EXISTS (SELECT 1 FROM INFORMATION_SCHEMA.COLUMNS WHERE TABLE_NAME='Products' AND COLUMN_NAME='Dimensions')
BEGIN
    ALTER TABLE [Products] ADD [Dimensions] nvarchar(max) NULL
    PRINT 'Added Products.Dimensions'
END

IF NOT EXISTS (SELECT 1 FROM INFORMATION_SCHEMA.COLUMNS WHERE TABLE_NAME='Products' AND COLUMN_NAME='Weight')
BEGIN
    ALTER TABLE [Products] ADD [Weight] decimal(10,2) NULL
    PRINT 'Added Products.Weight'
END

IF NOT EXISTS (SELECT 1 FROM INFORMATION_SCHEMA.COLUMNS WHERE TABLE_NAME='Products' AND COLUMN_NAME='ReorderLevel')
BEGIN
    ALTER TABLE [Products] ADD [ReorderLevel] int NULL
    PRINT 'Added Products.ReorderLevel'
END

IF NOT EXISTS (SELECT 1 FROM INFORMATION_SCHEMA.COLUMNS WHERE TABLE_NAME='Products' AND COLUMN_NAME='MaxStockLevel')
BEGIN
    ALTER TABLE [Products] ADD [MaxStockLevel] int NULL
    PRINT 'Added Products.MaxStockLevel'
END

IF NOT EXISTS (SELECT 1 FROM INFORMATION_SCHEMA.COLUMNS WHERE TABLE_NAME='Products' AND COLUMN_NAME='Unit')
BEGIN
    ALTER TABLE [Products] ADD [Unit] nvarchar(50) NULL
    PRINT 'Added Products.Unit'
END

-- ===================== Stocks =====================
IF NOT EXISTS (SELECT 1 FROM INFORMATION_SCHEMA.COLUMNS WHERE TABLE_NAME='Stocks' AND COLUMN_NAME='CreatedBy')
BEGIN
    ALTER TABLE [Stocks] ADD [CreatedBy] nvarchar(max) NULL
    PRINT 'Added Stocks.CreatedBy'
END

IF NOT EXISTS (SELECT 1 FROM INFORMATION_SCHEMA.COLUMNS WHERE TABLE_NAME='Stocks' AND COLUMN_NAME='UpdatedBy')
BEGIN
    ALTER TABLE [Stocks] ADD [UpdatedBy] nvarchar(max) NULL
    PRINT 'Added Stocks.UpdatedBy'
END

IF NOT EXISTS (SELECT 1 FROM INFORMATION_SCHEMA.COLUMNS WHERE TABLE_NAME='Stocks' AND COLUMN_NAME='LastRestocked')
BEGIN
    ALTER TABLE [Stocks] ADD [LastRestocked] datetime2 NULL
    PRINT 'Added Stocks.LastRestocked'
END

IF NOT EXISTS (SELECT 1 FROM INFORMATION_SCHEMA.COLUMNS WHERE TABLE_NAME='Stocks' AND COLUMN_NAME='Location')
BEGIN
    ALTER TABLE [Stocks] ADD [Location] nvarchar(50) NULL
    PRINT 'Added Stocks.Location'
END

IF NOT EXISTS (SELECT 1 FROM INFORMATION_SCHEMA.COLUMNS WHERE TABLE_NAME='Stocks' AND COLUMN_NAME='MaxStock')
BEGIN
    ALTER TABLE [Stocks] ADD [MaxStock] int NULL
    PRINT 'Added Stocks.MaxStock'
END

IF NOT EXISTS (SELECT 1 FROM INFORMATION_SCHEMA.COLUMNS WHERE TABLE_NAME='Stocks' AND COLUMN_NAME='ReorderPoint')
BEGIN
    ALTER TABLE [Stocks] ADD [ReorderPoint] int NULL
    PRINT 'Added Stocks.ReorderPoint'
END

-- ===================== AuditLogs =====================
IF NOT EXISTS (SELECT 1 FROM INFORMATION_SCHEMA.COLUMNS WHERE TABLE_NAME='AuditLogs' AND COLUMN_NAME='CreatedBy')
BEGIN
    ALTER TABLE [AuditLogs] ADD [CreatedBy] nvarchar(max) NULL
    PRINT 'Added AuditLogs.CreatedBy'
END

IF NOT EXISTS (SELECT 1 FROM INFORMATION_SCHEMA.COLUMNS WHERE TABLE_NAME='AuditLogs' AND COLUMN_NAME='UpdatedBy')
BEGIN
    ALTER TABLE [AuditLogs] ADD [UpdatedBy] nvarchar(max) NULL
    PRINT 'Added AuditLogs.UpdatedBy'
END

-- ===================== Customers =====================
IF NOT EXISTS (SELECT 1 FROM INFORMATION_SCHEMA.COLUMNS WHERE TABLE_NAME='Customers' AND COLUMN_NAME='CreatedBy')
BEGIN
    ALTER TABLE [Customers] ADD [CreatedBy] nvarchar(max) NULL
    PRINT 'Added Customers.CreatedBy'
END

IF NOT EXISTS (SELECT 1 FROM INFORMATION_SCHEMA.COLUMNS WHERE TABLE_NAME='Customers' AND COLUMN_NAME='UpdatedBy')
BEGIN
    ALTER TABLE [Customers] ADD [UpdatedBy] nvarchar(max) NULL
    PRINT 'Added Customers.UpdatedBy'
END

-- ===================== Suppliers =====================
IF NOT EXISTS (SELECT 1 FROM INFORMATION_SCHEMA.COLUMNS WHERE TABLE_NAME='Suppliers' AND COLUMN_NAME='CreatedBy')
BEGIN
    ALTER TABLE [Suppliers] ADD [CreatedBy] nvarchar(max) NULL
    PRINT 'Added Suppliers.CreatedBy'
END

IF NOT EXISTS (SELECT 1 FROM INFORMATION_SCHEMA.COLUMNS WHERE TABLE_NAME='Suppliers' AND COLUMN_NAME='UpdatedBy')
BEGIN
    ALTER TABLE [Suppliers] ADD [UpdatedBy] nvarchar(max) NULL
    PRINT 'Added Suppliers.UpdatedBy'
END

-- ===================== Warehouses =====================
IF NOT EXISTS (SELECT 1 FROM INFORMATION_SCHEMA.COLUMNS WHERE TABLE_NAME='Warehouses' AND COLUMN_NAME='CreatedBy')
BEGIN
    ALTER TABLE [Warehouses] ADD [CreatedBy] nvarchar(max) NULL
    PRINT 'Added Warehouses.CreatedBy'
END

IF NOT EXISTS (SELECT 1 FROM INFORMATION_SCHEMA.COLUMNS WHERE TABLE_NAME='Warehouses' AND COLUMN_NAME='UpdatedBy')
BEGIN
    ALTER TABLE [Warehouses] ADD [UpdatedBy] nvarchar(max) NULL
    PRINT 'Added Warehouses.UpdatedBy'
END

-- ===================== Users =====================
IF NOT EXISTS (SELECT 1 FROM INFORMATION_SCHEMA.COLUMNS WHERE TABLE_NAME='Users' AND COLUMN_NAME='CreatedBy')
BEGIN
    ALTER TABLE [Users] ADD [CreatedBy] nvarchar(max) NULL
    PRINT 'Added Users.CreatedBy'
END

IF NOT EXISTS (SELECT 1 FROM INFORMATION_SCHEMA.COLUMNS WHERE TABLE_NAME='Users' AND COLUMN_NAME='UpdatedBy')
BEGIN
    ALTER TABLE [Users] ADD [UpdatedBy] nvarchar(max) NULL
    PRINT 'Added Users.UpdatedBy'
END

-- ===================== PurchaseOrders =====================
IF NOT EXISTS (SELECT 1 FROM INFORMATION_SCHEMA.COLUMNS WHERE TABLE_NAME='PurchaseOrders' AND COLUMN_NAME='CreatedBy')
BEGIN
    ALTER TABLE [PurchaseOrders] ADD [CreatedBy] nvarchar(max) NULL
    PRINT 'Added PurchaseOrders.CreatedBy'
END

IF NOT EXISTS (SELECT 1 FROM INFORMATION_SCHEMA.COLUMNS WHERE TABLE_NAME='PurchaseOrders' AND COLUMN_NAME='UpdatedBy')
BEGIN
    ALTER TABLE [PurchaseOrders] ADD [UpdatedBy] nvarchar(max) NULL
    PRINT 'Added PurchaseOrders.UpdatedBy'
END

-- ===================== SalesOrders =====================
IF NOT EXISTS (SELECT 1 FROM INFORMATION_SCHEMA.COLUMNS WHERE TABLE_NAME='SalesOrders' AND COLUMN_NAME='CreatedBy')
BEGIN
    ALTER TABLE [SalesOrders] ADD [CreatedBy] nvarchar(max) NULL
    PRINT 'Added SalesOrders.CreatedBy'
END

IF NOT EXISTS (SELECT 1 FROM INFORMATION_SCHEMA.COLUMNS WHERE TABLE_NAME='SalesOrders' AND COLUMN_NAME='UpdatedBy')
BEGIN
    ALTER TABLE [SalesOrders] ADD [UpdatedBy] nvarchar(max) NULL
    PRINT 'Added SalesOrders.UpdatedBy'
END

-- ===================== PurchaseOrderItems =====================
IF NOT EXISTS (SELECT 1 FROM INFORMATION_SCHEMA.COLUMNS WHERE TABLE_NAME='PurchaseOrderItems' AND COLUMN_NAME='CreatedBy')
BEGIN
    ALTER TABLE [PurchaseOrderItems] ADD [CreatedBy] nvarchar(max) NULL
    PRINT 'Added PurchaseOrderItems.CreatedBy'
END

IF NOT EXISTS (SELECT 1 FROM INFORMATION_SCHEMA.COLUMNS WHERE TABLE_NAME='PurchaseOrderItems' AND COLUMN_NAME='UpdatedBy')
BEGIN
    ALTER TABLE [PurchaseOrderItems] ADD [UpdatedBy] nvarchar(max) NULL
    PRINT 'Added PurchaseOrderItems.UpdatedBy'
END

-- ===================== SalesOrderItems =====================
IF NOT EXISTS (SELECT 1 FROM INFORMATION_SCHEMA.COLUMNS WHERE TABLE_NAME='SalesOrderItems' AND COLUMN_NAME='CreatedBy')
BEGIN
    ALTER TABLE [SalesOrderItems] ADD [CreatedBy] nvarchar(max) NULL
    PRINT 'Added SalesOrderItems.CreatedBy'
END

IF NOT EXISTS (SELECT 1 FROM INFORMATION_SCHEMA.COLUMNS WHERE TABLE_NAME='SalesOrderItems' AND COLUMN_NAME='UpdatedBy')
BEGIN
    ALTER TABLE [SalesOrderItems] ADD [UpdatedBy] nvarchar(max) NULL
    PRINT 'Added SalesOrderItems.UpdatedBy'
END

-- Add FK for Categories.ParentCategoryId if not already present
IF NOT EXISTS (SELECT 1 FROM INFORMATION_SCHEMA.TABLE_CONSTRAINTS WHERE TABLE_NAME='Categories' AND CONSTRAINT_NAME='FK_Categories_Categories_ParentCategoryId')
BEGIN
    IF EXISTS (SELECT 1 FROM INFORMATION_SCHEMA.COLUMNS WHERE TABLE_NAME='Categories' AND COLUMN_NAME='ParentCategoryId')
    BEGIN
        ALTER TABLE [Categories] ADD CONSTRAINT [FK_Categories_Categories_ParentCategoryId] FOREIGN KEY ([ParentCategoryId]) REFERENCES [Categories] ([Id])
        PRINT 'Added FK_Categories_Categories_ParentCategoryId'
    END
END

PRINT 'All done!'
SELECT * FROM [__EFMigrationsHistory]
