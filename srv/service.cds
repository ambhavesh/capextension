using {Northwind} from './external/Northwind';

service NORTHWIND_SRV {
    entity Products as
        projection on Northwind.Products {
            key ProductID,
                ProductName,
                SupplierID,
                CategoryID
        };

        entity Employees as projection on Northwind.Employees{
            key EmployeeID,
                LastName,
                FirstName,
                Title
        };

}
