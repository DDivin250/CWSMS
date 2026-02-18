-- Create database
CREATE DATABASE CWSMS;

-- Use the database
USE CWSMS;

-- Create Package table
CREATE TABLE Package (
    PackageNumber INT PRIMARY KEY AUTO_INCREMENT,
    PackageName VARCHAR(50) NOT NULL,
    PackageDescription VARCHAR(100),
    PackagePrice DECIMAL(10,2) NOT NULL
);

-- Create Car table
CREATE TABLE Car (
    PlateNumber VARCHAR(20) PRIMARY KEY,
    CarType VARCHAR(50),
    CarSize VARCHAR(20),
    DriverName VARCHAR(100),
    PhoneNumber VARCHAR(15)
);

-- Create ServicePackage table (junction table)
CREATE TABLE ServicePackage (
    RecordNumber INT PRIMARY KEY AUTO_INCREMENT,
    PlateNumber VARCHAR(20),
    PackageNumber INT,
    ServiceDate DATE,
    FOREIGN KEY (PlateNumber) REFERENCES Car(PlateNumber),
    FOREIGN KEY (PackageNumber) REFERENCES Package(PackageNumber)
);

-- Create Payment table
CREATE TABLE Payment (
    PaymentNumber INT PRIMARY KEY AUTO_INCREMENT,
    RecordNumber INT,
    AmountPaid DECIMAL(10,2),
    PaymentDate DATE,
    FOREIGN KEY (RecordNumber) REFERENCES ServicePackage(RecordNumber)
);

-- Insert sample data for Packages
INSERT INTO Package (PackageName, PackageDescription, PackagePrice) VALUES
('Basic wash', 'Exterior hand wash', 5000.00),
('Classic wash', 'Interior hand wash', 10000.00),
('Premium wash', 'Exterior and Interior hand wash', 20000.00);