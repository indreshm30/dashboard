package com.example.intern_work.repo;

import com.example.intern_work.entity.Revenue;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import java.time.LocalDate;
import java.util.List;

import org.springframework.data.jpa.repository.JpaRepository;

public interface RevenueRepository extends JpaRepository<Revenue, Integer> {
   @Query(value = """
  SELECT d.Dept_ID, d.Dept_Name, SUM(r.Revenue) AS totalRevenue
  FROM Revenue r
  JOIN Employee e   ON e.Emp_ID = r.Emp_ID
  JOIN Department d ON d.Dept_ID = e.Dept_ID
  GROUP BY d.Dept_ID, d.Dept_Name
  ORDER BY totalRevenue DESC
""", nativeQuery = true)
List<Object[]> revenueByDepartmentAllTime();


  @Query(value = """
  SELECT DATE_FORMAT(r.Month, '%Y-%m-01') AS monthKey,
         SUM(r.Revenue) AS totalRevenue
  FROM Revenue r
  GROUP BY DATE_FORMAT(r.Month, '%Y-%m-01')
  ORDER BY monthKey
""", nativeQuery = true)
List<Object[]> revenueByMonthAllTime();

  List<Revenue> findByEmployeeEmpIdIn(List<Integer> empIds);
  List<Revenue> findByEmployeeEmpId(Integer empId);
}


