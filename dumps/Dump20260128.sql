CREATE DATABASE  IF NOT EXISTS `intern_work` /*!40100 DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci */ /*!80016 DEFAULT ENCRYPTION='N' */;
USE `intern_work`;
-- MySQL dump 10.13  Distrib 8.0.44, for Win64 (x86_64)
--
-- Host: 127.0.0.1    Database: intern_work
-- ------------------------------------------------------
-- Server version	8.0.44

/*!40101 SET @OLD_CHARACTER_SET_CLIENT=@@CHARACTER_SET_CLIENT */;
/*!40101 SET @OLD_CHARACTER_SET_RESULTS=@@CHARACTER_SET_RESULTS */;
/*!40101 SET @OLD_COLLATION_CONNECTION=@@COLLATION_CONNECTION */;
/*!50503 SET NAMES utf8 */;
/*!40103 SET @OLD_TIME_ZONE=@@TIME_ZONE */;
/*!40103 SET TIME_ZONE='+00:00' */;
/*!40014 SET @OLD_UNIQUE_CHECKS=@@UNIQUE_CHECKS, UNIQUE_CHECKS=0 */;
/*!40014 SET @OLD_FOREIGN_KEY_CHECKS=@@FOREIGN_KEY_CHECKS, FOREIGN_KEY_CHECKS=0 */;
/*!40101 SET @OLD_SQL_MODE=@@SQL_MODE, SQL_MODE='NO_AUTO_VALUE_ON_ZERO' */;
/*!40111 SET @OLD_SQL_NOTES=@@SQL_NOTES, SQL_NOTES=0 */;

--
-- Table structure for table `company_performance`
--

DROP TABLE IF EXISTS `company_performance`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `company_performance` (
  `Comp_Perf_ID` int NOT NULL AUTO_INCREMENT,
  `Quarter` varchar(50) DEFAULT NULL,
  `Revenue` decimal(5,4) DEFAULT NULL,
  `Profitability` decimal(5,4) DEFAULT NULL,
  PRIMARY KEY (`Comp_Perf_ID`)
) ENGINE=InnoDB AUTO_INCREMENT=2 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `company_performance`
--

LOCK TABLES `company_performance` WRITE;
/*!40000 ALTER TABLE `company_performance` DISABLE KEYS */;
INSERT INTO `company_performance` VALUES (1,'Q4_2025',0.1000,0.0500);
/*!40000 ALTER TABLE `company_performance` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `department`
--

DROP TABLE IF EXISTS `department`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `department` (
  `Dept_ID` int NOT NULL,
  `Dept_Name` varchar(100) NOT NULL,
  `Status` varchar(100) DEFAULT NULL,
  PRIMARY KEY (`Dept_ID`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `department`
--

LOCK TABLES `department` WRITE;
/*!40000 ALTER TABLE `department` DISABLE KEYS */;
INSERT INTO `department` VALUES (0,'Business','Active'),(1,'Engineering','Active'),(2,'Operations','Active'),(3,'Finance','Active');
/*!40000 ALTER TABLE `department` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `employee`
--

DROP TABLE IF EXISTS `employee`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `employee` (
  `Emp_ID` int NOT NULL,
  `Emp_Name` varchar(100) NOT NULL,
  `Grade` varchar(50) DEFAULT NULL,
  `Created_Date` date DEFAULT NULL,
  `Employment_Type` varchar(50) DEFAULT NULL,
  `Base_CTC` int DEFAULT NULL,
  `Fixed_Pay` int DEFAULT NULL,
  `Variable_Pay` int DEFAULT NULL,
  `Emp_Status` varchar(50) DEFAULT NULL,
  `Email` varchar(150) NOT NULL,
  `Phone` varchar(50) DEFAULT NULL,
  `Location` varchar(50) DEFAULT NULL,
  `Manager_ID` int DEFAULT NULL,
  `Dept_ID` int NOT NULL,
  `Project_ID` int NOT NULL,
  `Last_Updated_Date` date DEFAULT NULL,
  `Changed_By` varchar(100) NOT NULL,
  PRIMARY KEY (`Emp_ID`),
  UNIQUE KEY `Email` (`Email`),
  KEY `Dept_ID` (`Dept_ID`),
  KEY `Project_ID` (`Project_ID`),
  KEY `fk_employee_manager_emp` (`Manager_ID`),
  CONSTRAINT `employee_ibfk_1` FOREIGN KEY (`Dept_ID`) REFERENCES `department` (`Dept_ID`) ON DELETE RESTRICT ON UPDATE CASCADE,
  CONSTRAINT `employee_ibfk_2` FOREIGN KEY (`Project_ID`) REFERENCES `project` (`Project_ID`) ON DELETE RESTRICT ON UPDATE CASCADE,
  CONSTRAINT `fk_employee_manager_emp` FOREIGN KEY (`Manager_ID`) REFERENCES `manager` (`Manager_ID`) ON DELETE SET NULL ON UPDATE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `employee`
--

LOCK TABLES `employee` WRITE;
/*!40000 ALTER TABLE `employee` DISABLE KEYS */;
INSERT INTO `employee` VALUES (499,'Nitin Kumar','G5',NULL,'Full-Time',12000000,10000000,2000000,'Active','nitin.kumar@company.com',NULL,NULL,499,0,201,NULL,'Super User'),(500,'Raj Sharma ','G3',NULL,'Permanent',4000000,3000000,1000000,'Active','raj.sharma@gmail.com',NULL,NULL,499,2,201,NULL,'Manager-499'),(501,'Ravi Kumar ','G4',NULL,'Full-Time',1200000,900000,300000,'Active','ravi.kumar@gmail.com',NULL,NULL,499,1,201,NULL,'Manager-499'),(502,'Jayant Pillai','G2',NULL,'Full-Time',680000,540000,140000,'Active','jayant.pillai544@example.com',NULL,NULL,499,2,201,NULL,'Manager-499'),(503,'Aarav Mehta','G5',NULL,'Full-Time',1200000,900000,300000,'Active','aarav.mehta@example.com',NULL,NULL,499,3,201,NULL,'Manager-499'),(504,'Neha Sharma','G4',NULL,'Contract',800000,650000,150000,'Active','neha.sharma@example.com',NULL,NULL,499,2,201,NULL,'Manager-499'),(505,'Rohan Iyer','G3',NULL,'Intern',300000,300000,0,'Onboarding','rohan.iyer@example.com',NULL,NULL,499,1,201,NULL,'Manager-499'),(506,'Ananya Gupta','G5',NULL,'Full-Time',1200000,900000,300000,'Active','ananya.gupta506@example.com',NULL,NULL,501,1,201,NULL,'Manager-501'),(507,'Vikram Singh','G4',NULL,'Contract',850000,650000,200000,'Active','vikram.singh507@example.com',NULL,NULL,501,1,201,NULL,'Manager-501'),(508,'Shreya Bose','G3',NULL,'Intern',300000,300000,0,'Onboarding','shreya.bose508@example.com',NULL,NULL,501,1,201,NULL,'Manager-501'),(509,'Aditya Joshi','G4',NULL,'Full-Time',950000,750000,200000,'Active','aditya.joshi509@example.com',NULL,NULL,501,1,201,NULL,'Manager-501'),(510,'Pooja Desai','G2',NULL,'Part-Time',500000,400000,100000,'Probation','pooja.desai510@example.com',NULL,NULL,501,1,201,NULL,'Manager-501'),(511,'Siddharth Rao','G5',NULL,'Full-Time',1300000,980000,320000,'Active','siddharth.rao511@example.com',NULL,NULL,506,1,201,NULL,'Manager-506'),(512,'Meera Iqbal','G4',NULL,'Contract',820000,640000,180000,'Active','meera.iqbal512@example.com',NULL,NULL,506,1,201,NULL,'Manager-506'),(513,'Arjun Chatterjee','G3',NULL,'Intern',320000,320000,0,'Onboarding','arjun.chatterjee513@example.com',NULL,NULL,506,1,201,NULL,'Manager-506'),(514,'Kavya Menon','G4',NULL,'Full-Time',1000000,780000,220000,'Active','kavya.menon514@example.com',NULL,NULL,506,1,201,NULL,'Manager-506'),(515,'Harsh Patel','G2',NULL,'Part-Time',520000,410000,110000,'Probation','harsh.patel515@example.com',NULL,NULL,506,1,201,NULL,'Manager-506'),(516,'Isha Kulkarni','G3',NULL,'Full-Time',700000,560000,140000,'Active','isha.kulkarni516@example.com',NULL,NULL,506,1,201,NULL,'Manager-506'),(517,'Nikhil Bansal','G4',NULL,'Full-Time',980000,760000,220000,'Active','nikhil.bansal517@example.com',NULL,NULL,506,1,201,NULL,'Manager-506'),(518,'Tanya Sood','G2',NULL,'Contract',600000,480000,120000,'Active','tanya.sood518@example.com',NULL,NULL,506,1,201,NULL,'Manager-506'),(519,'Rahul Nambiar','G5',NULL,'Full-Time',1450000,1100000,350000,'Active','rahul.nambiar519@example.com',NULL,NULL,506,1,201,NULL,'Manager-506'),(520,'Simran Kaur','G3',NULL,'Intern',280000,280000,0,'Onboarding','simran.kaur520@example.com',NULL,NULL,506,1,201,NULL,'Manager-506'),(521,'Ritika Malhotra','G4',NULL,'Full-Time',920000,720000,200000,'Active','ritika.malhotra521@example.com',NULL,NULL,503,3,201,NULL,'Manager-503'),(522,'Manish Sethi','G3',NULL,'Contract',750000,580000,170000,'Active','manish.sethi522@example.com',NULL,NULL,503,3,201,NULL,'Manager-503'),(523,'Deepa Reddy','G2',NULL,'Part-Time',480000,380000,100000,'Probation','deepa.reddy523@example.com',NULL,NULL,503,3,201,NULL,'Manager-503'),(524,'Yashwanth Shekar','G5',NULL,'Full-Time',1500000,1125000,375000,'Active','yashwanth.shekar524@example.com',NULL,NULL,503,3,201,NULL,'Manager-503'),(525,'Sanya Kapoor','G4',NULL,'Full-Time',890000,700000,190000,'Active','sanya.kapoor525@example.com',NULL,NULL,500,2,201,NULL,'Manager-500'),(526,'Pranav Das','G3',NULL,'Contract',760000,590000,170000,'Active','pranav.das526@example.com',NULL,NULL,500,2,201,NULL,'Manager-500'),(527,'Aditi Saxena','G2',NULL,'Part-Time',510000,410000,100000,'Probation','aditi.saxena527@example.com',NULL,NULL,500,2,201,NULL,'Manager-500'),(528,'Karthik Narayan','G5',NULL,'Full-Time',1550000,1150000,400000,'Active','karthik.narayan528@example.com',NULL,NULL,500,2,201,NULL,'Manager-500'),(529,'Nandini Pillai','G3',NULL,'Intern',310000,310000,0,'Onboarding','nandini.pillai529@example.com',NULL,NULL,500,2,201,NULL,'Manager-500'),(530,'Akhil Khanna','G4',NULL,'Full-Time',940000,740000,200000,'Active','akhil.khanna530@example.com',NULL,NULL,525,2,201,NULL,'Manager-525'),(531,'Divya Bhatia','G3',NULL,'Contract',780000,600000,180000,'Active','divya.bhatia531@example.com',NULL,NULL,525,2,201,NULL,'Manager-525'),(532,'Sameer Kulkarni','G2',NULL,'Part-Time',520000,420000,100000,'Probation','sameer.kulkarni532@example.com',NULL,NULL,525,2,201,NULL,'Manager-525'),(533,'Keerthi Krishnan','G5',NULL,'Full-Time',1600000,1200000,400000,'Active','keerthi.krishnan533@example.com',NULL,NULL,525,2,201,NULL,'Manager-525'),(534,'Varun Aggarwal','G3',NULL,'Intern',290000,290000,0,'Onboarding','varun.aggarwal534@example.com',NULL,NULL,525,2,201,NULL,'Manager-525'),(535,'Ankita Roy','G4',NULL,'Full-Time',910000,710000,200000,'Active','ankita.roy535@example.com',NULL,NULL,525,2,201,NULL,'Manager-525'),(536,'Rishabh Tiwari','G3',NULL,'Contract',740000,570000,170000,'Active','rishabh.tiwari536@example.com',NULL,NULL,525,2,201,NULL,'Manager-525'),(537,'Pallavi Nanda','G2',NULL,'Full-Time',650000,520000,130000,'Active','pallavi.nanda537@example.com',NULL,NULL,525,2,201,NULL,'Manager-525'),(538,'Omkar Jadhav','G4',NULL,'Full-Time',990000,770000,220000,'Active','omkar.jadhav538@example.com',NULL,NULL,525,2,201,NULL,'Manager-525'),(539,'Shalini Suresh','G3',NULL,'Contract',800000,620000,180000,'Active','shalini.suresh539@example.com',NULL,NULL,525,2,201,NULL,'Manager-525'),(540,'Abhishek Dutta','G2',NULL,'Part-Time',540000,430000,110000,'Probation','abhishek.dutta540@example.com',NULL,NULL,525,2,201,NULL,'Manager-525'),(541,'Megha Jain','G5',NULL,'Full-Time',1500000,1125000,375000,'Active','megha.jain541@example.com',NULL,NULL,525,2,201,NULL,'Manager-525'),(542,'Suraj Prakash','G3',NULL,'Full-Time',720000,580000,140000,'Active','suraj.prakash542@example.com',NULL,NULL,525,2,201,NULL,'Manager-525'),(543,'Tamanna Farooq','G4',NULL,'Contract',860000,670000,190000,'Active','tamanna.farooq543@example.com',NULL,NULL,525,2,201,NULL,'Manager-525'),(544,'Arjun Nair','G3',NULL,'Full-Time',720000,580000,140000,'Active','arjun.nair544@example.com',NULL,NULL,503,3,201,NULL,'Manager-503'),(545,'Priya Iyer','G4',NULL,'Full-Time',980000,760000,220000,'Active','priya.iyer545@example.com',NULL,NULL,503,3,201,NULL,'Manager-503'),(546,'Rohan Verma','G2',NULL,'Contract',600000,480000,120000,'Active','rohan.verma546@example.com',NULL,NULL,503,3,201,NULL,'Manager-503'),(547,'Megha Sharma','G5',NULL,'Full-Time',1500000,1125000,375000,'Active','megha.sharma547@example.com',NULL,NULL,503,3,201,NULL,'Manager-503'),(548,'Kunal Mehta','G3',NULL,'Contract',740000,570000,170000,'Active','kunal.mehta548@example.com',NULL,NULL,503,3,201,NULL,'Manager-503'),(549,'Anjali Rao','G4',NULL,'Full-Time',920000,720000,200000,'Active','anjali.rao549@example.com',NULL,NULL,503,3,201,NULL,'Manager-503'),(550,'Deepak Sethi','G2',NULL,'Part-Time',520000,420000,100000,'Probation','deepak.sethi550@example.com',NULL,NULL,503,3,201,NULL,'Manager-503'),(551,'Simran Kapoor','G3',NULL,'Full-Time',700000,560000,140000,'Active','simran.kapoor551@example.com',NULL,NULL,503,3,201,NULL,'Manager-503'),(552,'Vivek Malhotra','G4',NULL,'Contract',850000,650000,200000,'Active','vivek.malhotra552@example.com',NULL,NULL,503,3,201,NULL,'Manager-503'),(553,'Tanya Menon','G2',NULL,'Full-Time',650000,520000,130000,'Active','tanya.menon553@example.com',NULL,NULL,503,3,201,NULL,'Manager-503'),(554,'Nikhil Bhat','G5',NULL,'Full-Time',1450000,1100000,350000,'Active','nikhil.bhat554@example.com',NULL,NULL,503,3,201,NULL,'Manager-503'),(555,'Neeraj Kulkarni','G3',NULL,'Contract',760000,590000,170000,'Active','neeraj.kulkarni555@example.com',NULL,NULL,503,3,201,NULL,'Manager-503'),(556,'Pooja Reddy','G4',NULL,'Full-Time',1000000,780000,220000,'Active','pooja.reddy556@example.com',NULL,NULL,503,3,201,NULL,'Manager-503'),(557,'Harshit Chawla','G2',NULL,'Part-Time',480000,380000,100000,'Probation','harshit.chawla557@example.com',NULL,NULL,503,3,201,NULL,'Manager-503'),(558,'Aditi Nambiar','G3',NULL,'Full-Time',680000,540000,140000,'Active','aditi.nambiar558@example.com',NULL,NULL,503,3,201,NULL,'Manager-503'),(559,'Manav Joshi','G4',NULL,'Contract',800000,620000,180000,'Active','manav.joshi559@example.com',NULL,NULL,503,3,201,NULL,'Manager-503'),(560,'Shreya Gupta','G5',NULL,'Full-Time',1550000,1150000,400000,'Active','shreya.gupta560@example.com',NULL,NULL,503,3,201,NULL,'Manager-503'),(561,'Siddhant Bose','G3',NULL,'Intern',320000,320000,0,'Onboarding','siddhant.bose561@example.com',NULL,NULL,503,3,201,NULL,'Manager-503'),(562,'Kavita Shekar','G4',NULL,'Full-Time',890000,700000,190000,'Active','kavita.shekar562@example.com',NULL,NULL,503,3,201,NULL,'Manager-503'),(563,'Ritvik Aggarwal','G2',NULL,'Contract',540000,430000,110000,'Active','ritvik.aggarwal563@example.com',NULL,NULL,503,3,201,NULL,'Manager-503'),(564,'Aman Kapoor','G3',NULL,'Full-Time',780000,620000,160000,'Active','aman.kapoor564@example.com',NULL,NULL,501,1,201,NULL,'Manager-501'),(565,'Ishita Sharma','G4',NULL,'Full-Time',1050000,820000,230000,'Active','ishita.sharma565@example.com',NULL,NULL,501,1,201,NULL,'Manager-501'),(566,'Rahul Verma','G2',NULL,'Contract',620000,500000,120000,'Active','rahul.verma566@example.com',NULL,NULL,501,1,201,NULL,'Manager-501'),(567,'Neha Nair','G5',NULL,'Full-Time',1480000,1100000,380000,'Active','neha.nair567@example.com',NULL,NULL,501,1,201,NULL,'Manager-501'),(568,'Arnav Mehta','G3',NULL,'Contract',740000,580000,160000,'Active','arnav.mehta568@example.com',NULL,NULL,501,1,201,NULL,'Manager-501'),(569,'Priyanshi Rao','G4',NULL,'Full-Time',950000,740000,210000,'Active','priyanshi.rao569@example.com',NULL,NULL,501,1,201,NULL,'Manager-501'),(570,'Saurabh Sethi','G2',NULL,'Part-Time',520000,420000,100000,'Probation','saurabh.sethi570@example.com',NULL,NULL,501,1,201,NULL,'Manager-501'),(571,'Meera Iyer','G3',NULL,'Full-Time',700000,560000,140000,'Active','meera.iyer571@example.com',NULL,NULL,501,1,201,NULL,'Manager-501'),(572,'Vikrant Malhotra','G4',NULL,'Contract',880000,680000,200000,'Active','vikrant.malhotra572@example.com',NULL,NULL,501,1,201,NULL,'Manager-501'),(573,'Tanvi Menon','G2',NULL,'Full-Time',660000,530000,130000,'Active','tanvi.menon573@example.com',NULL,NULL,501,1,201,NULL,'Manager-501'),(574,'Nitesh Bhat','G5',NULL,'Full-Time',1520000,1120000,400000,'Active','nitesh.bhat574@example.com',NULL,NULL,501,1,201,NULL,'Manager-501'),(575,'Deepak Kulkarni','G3',NULL,'Contract',760000,590000,170000,'Active','deepak.kulkarni575@example.com',NULL,NULL,501,1,201,NULL,'Manager-501'),(576,'Pooja Deshmukh','G4',NULL,'Full-Time',990000,770000,220000,'Active','pooja.deshmukh576@example.com',NULL,NULL,501,1,201,NULL,'Manager-501'),(577,'Harshita Chawla','G2',NULL,'Part-Time',490000,390000,100000,'Probation','harshita.chawla577@example.com',NULL,NULL,501,1,201,NULL,'Manager-501'),(578,'Aditya Nambiar','G3',NULL,'Full-Time',690000,550000,140000,'Active','aditya.nambiar578@example.com',NULL,NULL,501,1,201,NULL,'Manager-501'),(579,'Manasi Joshi','G4',NULL,'Contract',820000,640000,180000,'Active','manasi.joshi579@example.com',NULL,NULL,501,1,201,NULL,'Manager-501'),(580,'Shreyansh Gupta','G5',NULL,'Full-Time',1580000,1180000,400000,'Active','shreyansh.gupta580@example.com',NULL,NULL,501,1,201,NULL,'Manager-501'),(581,'Siddhi Bose','G3',NULL,'Intern',300000,300000,0,'Onboarding','siddhi.bose581@example.com',NULL,NULL,501,1,201,NULL,'Manager-501'),(582,'Akash Sharma','G3',NULL,'Full-Time',760000,600000,160000,'Active','akash.sharma582@example.com',NULL,NULL,500,2,201,NULL,'Manager-500'),(583,'Riya Nair','G4',NULL,'Full-Time',980000,760000,220000,'Active','riya.nair583@example.com',NULL,NULL,500,2,201,NULL,'Manager-500'),(584,'Sameer Verma','G2',NULL,'Contract',600000,480000,120000,'Active','sameer.verma584@example.com',NULL,NULL,500,2,201,NULL,'Manager-500'),(585,'Ananya Mehta','G5',NULL,'Full-Time',1500000,1125000,375000,'Active','ananya.mehta585@example.com',NULL,NULL,500,2,201,NULL,'Manager-500'),(586,'Karan Rao','G3',NULL,'Contract',740000,570000,170000,'Active','karan.rao586@example.com',NULL,NULL,500,2,201,NULL,'Manager-500'),(587,'Pallavi Iyer','G4',NULL,'Full-Time',920000,720000,200000,'Active','pallavi.iyer587@example.com',NULL,NULL,500,2,201,NULL,'Manager-500'),(588,'Varun Sethi','G2',NULL,'Part-Time',520000,420000,100000,'Probation','varun.sethi588@example.com',NULL,NULL,500,2,201,NULL,'Manager-500'),(589,'Meenakshi Menon','G3',NULL,'Full-Time',700000,560000,140000,'Active','meenakshi.menon589@example.com',NULL,NULL,500,2,201,NULL,'Manager-500'),(590,'Vikram Malhotra','G4',NULL,'Contract',850000,650000,200000,'Active','vikram.malhotra590@example.com',NULL,NULL,500,2,201,NULL,'Manager-500'),(591,'Tanisha Kulkarni','G2',NULL,'Full-Time',650000,520000,130000,'Active','tanisha.kulkarni591@example.com',NULL,NULL,500,2,201,NULL,'Manager-500'),(592,'Naveen Bhat','G5',NULL,'Full-Time',1450000,1100000,350000,'Active','naveen.bhat592@example.com',NULL,NULL,500,2,201,NULL,'Manager-500'),(593,'Divya Kapoor','G3',NULL,'Contract',760000,590000,170000,'Active','divya.kapoor593@example.com',NULL,NULL,500,2,201,NULL,'Manager-500'),(594,'Prakash Reddy','G4',NULL,'Full-Time',1000000,780000,220000,'Active','prakash.reddy594@example.com',NULL,NULL,500,2,201,NULL,'Manager-500'),(595,'Harini Chawla','G2',NULL,'Part-Time',480000,380000,100000,'Probation','harini.chawla595@example.com',NULL,NULL,500,2,201,NULL,'Manager-500'),(596,'Adarsh Joshi','G3',NULL,'Full-Time',680000,540000,140000,'Active','adarsh.joshi596@example.com',NULL,NULL,500,2,201,NULL,'Manager-500'),(597,'Manav Nambiar','G4',NULL,'Contract',820000,640000,180000,'Active','manav.nambiar597@example.com',NULL,NULL,500,2,201,NULL,'Manager-500'),(598,'Shivani Gupta','G3',NULL,'Intern',310000,310000,0,'Onboarding','shivani.gupta598@example.com',NULL,NULL,500,2,201,NULL,'Manager-500');
/*!40000 ALTER TABLE `employee` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `fx_rate`
--

DROP TABLE IF EXISTS `fx_rate`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `fx_rate` (
  `Rate_ID` int NOT NULL,
  `Rate_Month` date NOT NULL,
  `From_Currency` varchar(5) NOT NULL,
  `To_Currency` varchar(5) NOT NULL,
  `Rate` decimal(18,8) NOT NULL,
  PRIMARY KEY (`Rate_ID`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `fx_rate`
--

LOCK TABLES `fx_rate` WRITE;
/*!40000 ALTER TABLE `fx_rate` DISABLE KEYS */;
/*!40000 ALTER TABLE `fx_rate` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `kpi`
--

DROP TABLE IF EXISTS `kpi`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `kpi` (
  `KPI_ID` int NOT NULL AUTO_INCREMENT,
  `Emp_ID` int NOT NULL,
  `Quarter` varchar(50) DEFAULT NULL,
  `KPI_Name` varchar(100) DEFAULT NULL,
  `Threshold` int NOT NULL,
  `Target` int NOT NULL,
  `Achieved` int NOT NULL,
  `Weightage` decimal(5,4) NOT NULL,
  PRIMARY KEY (`KPI_ID`),
  UNIQUE KEY `uq_kpi_emp_quarter_name` (`Emp_ID`,`Quarter`,`KPI_Name`),
  CONSTRAINT `kpi_ibfk_1` FOREIGN KEY (`Emp_ID`) REFERENCES `employee` (`Emp_ID`) ON DELETE RESTRICT ON UPDATE CASCADE
) ENGINE=InnoDB AUTO_INCREMENT=21 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `kpi`
--

LOCK TABLES `kpi` WRITE;
/*!40000 ALTER TABLE `kpi` DISABLE KEYS */;
INSERT INTO `kpi` VALUES (1,506,'Q4_2025','Delivery Excellence',3,5,5,0.4000),(2,506,'Q4_2025','Delivery Quality',3,5,5,0.4000),(3,506,'Q4_2025','Contribution to Organisation',3,4,3,0.2000),(4,500,'Q4_2025','Delivery Excellence',7,8,7,0.5000),(5,500,'Q4_2025','Delivery Quality',5,8,6,0.5000),(6,564,'Q4_2025','Delivery Excellence',4,7,5,0.3000),(7,564,'Q4_2025','Delivery Quality',5,8,7,0.7000),(8,565,'Q4_2025','Delivery Excellence',5,5,5,1.0000),(9,503,'Q4_2025','Delivery Excellence',4,7,5,0.4000),(10,503,'Q4_2025','Delivery Quality',4,8,5,0.6000),(11,501,'Q4_2025','Delivery Excellence',4,5,3,0.4000),(12,501,'Q4_2025','Delivery Quality',5,7,7,0.5000),(13,501,'Q4_2025','Contribution to Organisation',4,4,5,0.1000),(14,504,'Q4_2025','Delivery Excellence',3,5,4,0.2000),(15,504,'Q4_2025','Delivery Quality',4,5,7,0.8000),(16,502,'Q4_2025','Delivery Excellence',3,5,4,0.4000),(17,502,'Q4_2025','Delivery Quality',2,5,7,0.4000),(18,502,'Q4_2025','Contribution to Organisation',4,5,5,0.2000),(19,578,'Q4_2025','Delivery Excellence',5,5,8,0.3000),(20,578,'Q4_2025','Delivery Quality',3,7,4,0.7000);
/*!40000 ALTER TABLE `kpi` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `manager`
--

DROP TABLE IF EXISTS `manager`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `manager` (
  `Manager_ID` int NOT NULL,
  `Password_Hash` varchar(255) NOT NULL,
  `Span_Of_Control` varchar(50) DEFAULT NULL,
  `Is_HR_Manager` tinyint(1) DEFAULT NULL,
  `Level` int DEFAULT NULL,
  `Manager_Name` varchar(100) NOT NULL,
  PRIMARY KEY (`Manager_ID`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `manager`
--

LOCK TABLES `manager` WRITE;
/*!40000 ALTER TABLE `manager` DISABLE KEYS */;
INSERT INTO `manager` VALUES (499,'$2a$10$p.s0l7lSC50aD4.0FZzE4O4oEyFvTD6UIborwowEDXGv3TE2xyEpW','Business',0,4,'Nitin Kumar'),(500,'$2a$10$cuYSblN2JU7Oma5SQoNmf.hk9cuToskQxt6Ti4Rxd8cjstWAmYEXa','Operations',0,3,'Raj Sharma'),(501,'$2a$10$sVmB71P1Wj5QCqaacmn54Ocl5MvOk05OhRnlwxyoMR8OCc92CY68.','Engineering',0,3,'Ravi Kumar'),(503,'$2a$10$9Ijg3XjnHUT71chKO.J4u.vgNmhrbNGOin1PnGygDREtp72B/fcTe','Finance',0,3,'Aarav Mehta'),(506,'$2a$10$WRgcVsuUqQXkX4pyrr1PIOyExD2QZFv8IHe/PfsFg/z0wzHBuVJea','Engineering',0,2,'Ananya Gupta'),(525,'$2a$10$kttGmLHVS9Xzp9gffw.IEOTcPRr24C4gFOE1tYvuZgd4z.hvfoCVC','Operations',0,2,'Sanya Kapoor');
/*!40000 ALTER TABLE `manager` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `project`
--

DROP TABLE IF EXISTS `project`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `project` (
  `Project_ID` int NOT NULL,
  `Project_Name` varchar(50) DEFAULT NULL,
  `Client_Name` varchar(50) DEFAULT NULL,
  `Start_Date` date DEFAULT NULL,
  `End_Date` date DEFAULT NULL,
  PRIMARY KEY (`Project_ID`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `project`
--

LOCK TABLES `project` WRITE;
/*!40000 ALTER TABLE `project` DISABLE KEYS */;
INSERT INTO `project` VALUES (201,'HRMS Revamp','Acme Corp','2025-10-01','2026-03-31');
/*!40000 ALTER TABLE `project` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `revenue`
--

DROP TABLE IF EXISTS `revenue`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `revenue` (
  `Revenue_ID` int NOT NULL,
  `Emp_ID` int NOT NULL,
  `Emp_Name` varchar(100) NOT NULL,
  `Month` date NOT NULL,
  `Cost` decimal(15,2) NOT NULL,
  `Cost_Currency` varchar(5) NOT NULL,
  `Revenue` decimal(15,2) NOT NULL,
  `Revenue_Currency` varchar(5) NOT NULL,
  PRIMARY KEY (`Revenue_ID`),
  KEY `Emp_ID` (`Emp_ID`),
  CONSTRAINT `revenue_ibfk_1` FOREIGN KEY (`Emp_ID`) REFERENCES `employee` (`Emp_ID`) ON DELETE RESTRICT ON UPDATE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `revenue`
--

LOCK TABLES `revenue` WRITE;
/*!40000 ALTER TABLE `revenue` DISABLE KEYS */;
INSERT INTO `revenue` VALUES (999,499,'Nitin Kumar','2025-09-01',12000000.00,'USD',13550000.00,'USD'),(1000,500,'Raj Sharma','2025-09-01',4000000.00,'USD',4500000.00,'USD'),(1001,501,'Ravi Kumar','2025-09-01',1200000.00,'USD',1620000.00,'USD'),(1002,502,'Jayant Pillai','2025-09-01',680000.00,'USD',918000.00,'USD'),(1003,503,'Aarav Mehta','2025-09-01',1200000.00,'USD',1620000.00,'USD'),(1004,504,'Neha Sharma','2025-09-01',800000.00,'USD',960000.00,'USD'),(1005,505,'Rohan Iyer','2025-09-01',300000.00,'USD',150000.00,'USD'),(1006,506,'Ananya Gupta','2025-09-01',1200000.00,'USD',1620000.00,'USD'),(1007,507,'Vikram Singh','2025-09-01',850000.00,'USD',1020000.00,'USD'),(1008,508,'Shreya Bose','2025-09-01',300000.00,'USD',150000.00,'USD'),(1009,509,'Aditya Joshi','2025-09-01',950000.00,'USD',1282500.00,'USD'),(1010,510,'Pooja Desai','2025-09-01',500000.00,'USD',550000.00,'USD'),(1011,511,'Siddharth Rao','2025-09-01',1300000.00,'USD',1755000.00,'USD'),(1012,512,'Meera Iqbal','2025-09-01',820000.00,'USD',984000.00,'USD'),(1013,513,'Arjun Chatterjee','2025-09-01',320000.00,'USD',160000.00,'USD'),(1014,514,'Kavya Menon','2025-09-01',1000000.00,'USD',1350000.00,'USD'),(1015,515,'Harsh Patel','2025-09-01',520000.00,'USD',572000.00,'USD'),(1016,516,'Isha Kulkarni','2025-09-01',700000.00,'USD',945000.00,'USD'),(1017,517,'Nikhil Bansal','2025-09-01',980000.00,'USD',1323000.00,'USD'),(1018,518,'Tanya Sood','2025-09-01',600000.00,'USD',720000.00,'USD'),(1019,519,'Rahul Nambiar','2025-09-01',1450000.00,'USD',1957500.00,'USD'),(1020,520,'Simran Kaur','2025-09-01',280000.00,'USD',140000.00,'USD'),(1021,521,'Ritika Malhotra','2025-09-01',920000.00,'USD',1242000.00,'USD'),(1022,522,'Manish Sethi','2025-09-01',750000.00,'USD',900000.00,'USD'),(1023,523,'Deepa Reddy','2025-09-01',480000.00,'USD',528000.00,'USD'),(1024,524,'Yashwanth Shekar','2025-09-01',1500000.00,'USD',2025000.00,'USD'),(1025,525,'Sanya Kapoor','2025-09-01',890000.00,'USD',1201500.00,'USD'),(1026,526,'Pranav Das','2025-09-01',760000.00,'USD',912000.00,'USD'),(1027,527,'Aditi Saxena','2025-09-01',510000.00,'USD',561000.00,'USD'),(1028,528,'Karthik Narayan','2025-09-01',1550000.00,'USD',2092500.00,'USD'),(1029,529,'Nandini Pillai','2025-09-01',310000.00,'USD',155000.00,'USD'),(1030,530,'Akhil Khanna','2025-09-01',940000.00,'USD',1269000.00,'USD'),(1031,531,'Divya Bhatia','2025-09-01',780000.00,'USD',936000.00,'USD'),(1032,532,'Sameer Kulkarni','2025-09-01',520000.00,'USD',572000.00,'USD'),(1033,533,'Keerthi Krishnan','2025-09-01',1600000.00,'USD',2160000.00,'USD'),(1034,534,'Varun Aggarwal','2025-09-01',290000.00,'USD',145000.00,'USD'),(1035,535,'Ankita Roy','2025-09-01',910000.00,'USD',1228500.00,'USD'),(1036,536,'Rishabh Tiwari','2025-09-01',740000.00,'USD',888000.00,'USD'),(1037,537,'Pallavi Nanda','2025-09-01',650000.00,'USD',877500.00,'USD'),(1038,538,'Omkar Jadhav','2025-09-01',990000.00,'USD',1336500.00,'USD'),(1039,539,'Shalini Suresh','2025-09-01',800000.00,'USD',960000.00,'USD'),(1040,540,'Abhishek Dutta','2025-09-01',540000.00,'USD',594000.00,'USD'),(1041,541,'Megha Jain','2025-09-01',1500000.00,'USD',2025000.00,'USD'),(1042,542,'Suraj Prakash','2025-09-01',720000.00,'USD',972000.00,'USD'),(1043,543,'Tamanna Farooq','2025-09-01',860000.00,'USD',1032000.00,'USD'),(1044,544,'Arjun Nair','2025-09-01',720000.00,'USD',972000.00,'USD'),(1045,545,'Priya Iyer','2025-09-01',980000.00,'USD',1225000.00,'USD'),(1046,546,'Rohan Verma','2025-09-01',600000.00,'USD',744000.00,'USD'),(1047,547,'Megha Sharma','2025-09-01',1500000.00,'USD',1875000.00,'USD'),(1048,548,'Kunal Mehta','2025-09-01',740000.00,'USD',962000.00,'USD'),(1049,549,'Anjali Rao','2025-09-01',920000.00,'USD',1140800.00,'USD'),(1050,550,'Deepak Sethi','2025-09-01',520000.00,'USD',629200.00,'USD'),(1051,551,'Simran Kapoor','2025-09-01',700000.00,'USD',875000.00,'USD'),(1052,552,'Vivek Malhotra','2025-09-01',850000.00,'USD',1045500.00,'USD'),(1053,553,'Tanya Menon','2025-09-01',650000.00,'USD',799500.00,'USD'),(1054,554,'Nikhil Bhat','2025-09-01',1450000.00,'USD',1812500.00,'USD'),(1055,555,'Neeraj Kulkarni','2025-09-01',760000.00,'USD',942400.00,'USD'),(1056,556,'Pooja Reddy','2025-09-01',1000000.00,'USD',1270000.00,'USD'),(1057,557,'Harshit Chawla','2025-09-01',480000.00,'USD',585600.00,'USD'),(1058,558,'Aditi Nambiar','2025-09-01',680000.00,'USD',843200.00,'USD'),(1059,559,'Manav Joshi','2025-09-01',800000.00,'USD',1024000.00,'USD'),(1060,560,'Shreya Gupta','2025-09-01',1550000.00,'USD',1953000.00,'USD'),(1061,561,'Siddhant Bose','2025-09-01',320000.00,'USD',336000.00,'USD'),(1062,562,'Kavita Shekar','2025-09-01',890000.00,'USD',1112500.00,'USD'),(1063,563,'Ritvik Aggarwal','2025-09-01',540000.00,'USD',669600.00,'USD'),(1064,564,'Aman Kapoor','2025-09-01',780000.00,'USD',990600.00,'USD'),(1065,565,'Ishita Sharma','2025-09-01',1050000.00,'USD',1323000.00,'USD'),(1066,566,'Rahul Verma','2025-09-01',620000.00,'USD',768800.00,'USD'),(1067,567,'Neha Nair','2025-09-01',1480000.00,'USD',1850000.00,'USD'),(1068,568,'Arnav Mehta','2025-09-01',740000.00,'USD',917600.00,'USD'),(1069,569,'Priyanshi Rao','2025-09-01',950000.00,'USD',1197000.00,'USD'),(1070,570,'Saurabh Sethi','2025-09-01',520000.00,'USD',645000.00,'USD'),(1071,571,'Meera Iyer','2025-09-01',700000.00,'USD',868000.00,'USD'),(1072,572,'Vikrant Malhotra','2025-09-01',880000.00,'USD',1082400.00,'USD'),(1073,573,'Tanvi Menon','2025-09-01',660000.00,'USD',811800.00,'USD'),(1074,574,'Nitesh Bhat','2025-09-01',1520000.00,'USD',1900000.00,'USD'),(1075,575,'Deepak Kulkarni','2025-09-01',760000.00,'USD',942400.00,'USD'),(1076,576,'Pooja Deshmukh','2025-09-01',990000.00,'USD',1257300.00,'USD'),(1077,577,'Harshita Chawla','2025-09-01',490000.00,'USD',603100.00,'USD'),(1078,578,'Aditya Nambiar','2025-09-01',690000.00,'USD',869400.00,'USD'),(1079,579,'Manasi Joshi','2025-09-01',820000.00,'USD',1057800.00,'USD'),(1080,580,'Shreyansh Gupta','2025-09-01',1580000.00,'USD',1975000.00,'USD'),(1081,581,'Siddhi Bose','2025-09-01',300000.00,'USD',315000.00,'USD'),(1082,582,'Akash Sharma','2025-09-01',760000.00,'USD',958000.00,'USD'),(1083,583,'Riya Nair','2025-09-01',980000.00,'USD',1244600.00,'USD'),(1084,584,'Sameer Verma','2025-09-01',600000.00,'USD',750000.00,'USD'),(1085,585,'Ananya Mehta','2025-09-01',1500000.00,'USD',1890000.00,'USD'),(1086,586,'Karan Rao','2025-09-01',740000.00,'USD',925000.00,'USD'),(1087,587,'Pallavi Iyer','2025-09-01',920000.00,'USD',1140800.00,'USD'),(1088,588,'Varun Sethi','2025-09-01',520000.00,'USD',650000.00,'USD'),(1089,589,'Meenakshi Menon','2025-09-01',700000.00,'USD',875000.00,'USD'),(1090,590,'Vikram Malhotra','2025-09-01',850000.00,'USD',1054000.00,'USD'),(1091,591,'Tanisha Kulkarni','2025-09-01',650000.00,'USD',799500.00,'USD'),(1092,592,'Naveen Bhat','2025-09-01',1450000.00,'USD',1827000.00,'USD'),(1093,593,'Divya Kapoor','2025-09-01',760000.00,'USD',950000.00,'USD'),(1094,594,'Prakash Reddy','2025-09-01',1000000.00,'USD',1270000.00,'USD'),(1095,595,'Harini Chawla','2025-09-01',480000.00,'USD',595200.00,'USD'),(1096,596,'Adarsh Joshi','2025-09-01',680000.00,'USD',849000.00,'USD'),(1097,597,'Manav Nambiar','2025-09-01',820000.00,'USD',1033200.00,'USD'),(1098,598,'Shivani Gupta','2025-09-01',310000.00,'USD',325500.00,'USD'),(1999,499,'Nitin Kumar','2025-10-01',12000000.00,'USD',11550000.00,'USD'),(2000,500,'Raj Sharma','2025-10-01',4000000.00,'USD',5550000.00,'USD'),(2001,501,'Ravi Kumar','2025-10-01',1200000.00,'USD',1680000.00,'USD'),(2002,502,'Jayant Pillai','2025-10-01',680000.00,'USD',952000.00,'USD'),(2003,503,'Aarav Mehta','2025-10-01',1200000.00,'USD',1680000.00,'USD'),(2004,504,'Neha Sharma','2025-10-01',800000.00,'USD',1024000.00,'USD'),(2005,505,'Rohan Iyer','2025-10-01',300000.00,'USD',165000.00,'USD'),(2006,506,'Ananya Gupta','2025-10-01',1200000.00,'USD',1680000.00,'USD'),(2007,507,'Vikram Singh','2025-10-01',850000.00,'USD',1105000.00,'USD'),(2008,508,'Shreya Bose','2025-10-01',300000.00,'USD',165000.00,'USD'),(2009,509,'Aditya Joshi','2025-10-01',950000.00,'USD',1330000.00,'USD'),(2010,510,'Pooja Desai','2025-10-01',500000.00,'USD',600000.00,'USD'),(2011,511,'Siddharth Rao','2025-10-01',1300000.00,'USD',1872000.00,'USD'),(2012,512,'Meera Iqbal','2025-10-01',820000.00,'USD',1066000.00,'USD'),(2013,513,'Arjun Chatterjee','2025-10-01',320000.00,'USD',176000.00,'USD'),(2014,514,'Kavya Menon','2025-10-01',1000000.00,'USD',1430000.00,'USD'),(2015,515,'Harsh Patel','2025-10-01',520000.00,'USD',650000.00,'USD'),(2016,516,'Isha Kulkarni','2025-10-01',700000.00,'USD',1008000.00,'USD'),(2017,517,'Nikhil Bansal','2025-10-01',980000.00,'USD',1372000.00,'USD'),(2018,518,'Tanya Sood','2025-10-01',600000.00,'USD',780000.00,'USD'),(2019,519,'Rahul Nambiar','2025-10-01',1450000.00,'USD',2088000.00,'USD'),(2020,520,'Simran Kaur','2025-10-01',280000.00,'USD',154000.00,'USD'),(2021,521,'Ritika Malhotra','2025-10-01',920000.00,'USD',1288000.00,'USD'),(2022,522,'Manish Sethi','2025-10-01',750000.00,'USD',990000.00,'USD'),(2023,523,'Deepa Reddy','2025-10-01',480000.00,'USD',590000.00,'USD'),(2024,524,'Yashwanth Shekar','2025-10-01',1500000.00,'USD',2190000.00,'USD'),(2025,525,'Sanya Kapoor','2025-10-01',890000.00,'USD',1246000.00,'USD'),(2026,526,'Pranav Das','2025-10-01',760000.00,'USD',988000.00,'USD'),(2027,527,'Aditi Saxena','2025-10-01',510000.00,'USD',640000.00,'USD'),(2028,528,'Karthik Narayan','2025-10-01',1550000.00,'USD',2232000.00,'USD'),(2029,529,'Nandini Pillai','2025-10-01',310000.00,'USD',170500.00,'USD'),(2030,530,'Akhil Khanna','2025-10-01',940000.00,'USD',1316000.00,'USD'),(2031,531,'Divya Bhatia','2025-10-01',780000.00,'USD',1014000.00,'USD'),(2032,532,'Sameer Kulkarni','2025-10-01',520000.00,'USD',650000.00,'USD'),(2033,533,'Keerthi Krishnan','2025-10-01',1600000.00,'USD',2320000.00,'USD'),(2034,534,'Varun Aggarwal','2025-10-01',290000.00,'USD',159500.00,'USD'),(2035,535,'Ankita Roy','2025-10-01',910000.00,'USD',1274000.00,'USD'),(2036,536,'Rishabh Tiwari','2025-10-01',740000.00,'USD',962000.00,'USD'),(2037,537,'Pallavi Nanda','2025-10-01',650000.00,'USD',936000.00,'USD'),(2038,538,'Omkar Jadhav','2025-10-01',990000.00,'USD',1386000.00,'USD'),(2039,539,'Shalini Suresh','2025-10-01',800000.00,'USD',1040000.00,'USD'),(2040,540,'Abhishek Dutta','2025-10-01',540000.00,'USD',675000.00,'USD'),(2041,541,'Megha Jain','2025-10-01',1500000.00,'USD',2190000.00,'USD'),(2042,542,'Suraj Prakash','2025-10-01',720000.00,'USD',1030000.00,'USD'),(2043,543,'Tamanna Farooq','2025-10-01',860000.00,'USD',1118000.00,'USD'),(2044,544,'Arjun Nair','2025-10-01',720000.00,'USD',1044000.00,'USD'),(2045,545,'Priya Iyer','2025-10-01',980000.00,'USD',1421000.00,'USD'),(2046,546,'Rohan Verma','2025-10-01',600000.00,'USD',780000.00,'USD'),(2047,547,'Megha Sharma','2025-10-01',1500000.00,'USD',2175000.00,'USD'),(2048,548,'Kunal Mehta','2025-10-01',740000.00,'USD',962000.00,'USD'),(2049,549,'Anjali Rao','2025-10-01',920000.00,'USD',1334000.00,'USD'),(2050,550,'Deepak Sethi','2025-10-01',520000.00,'USD',624000.00,'USD'),(2051,551,'Simran Kapoor','2025-10-01',700000.00,'USD',1015000.00,'USD'),(2052,552,'Vivek Malhotra','2025-10-01',850000.00,'USD',1105000.00,'USD'),(2053,553,'Tanya Menon','2025-10-01',650000.00,'USD',942500.00,'USD'),(2054,554,'Nikhil Bhat','2025-10-01',1450000.00,'USD',2102500.00,'USD'),(2055,555,'Neeraj Kulkarni','2025-10-01',760000.00,'USD',988000.00,'USD'),(2056,556,'Pooja Reddy','2025-10-01',1000000.00,'USD',1450000.00,'USD'),(2057,557,'Harshit Chawla','2025-10-01',480000.00,'USD',576000.00,'USD'),(2058,558,'Aditi Nambiar','2025-10-01',680000.00,'USD',986000.00,'USD'),(2059,559,'Manav Joshi','2025-10-01',800000.00,'USD',1040000.00,'USD'),(2060,560,'Shreya Gupta','2025-10-01',1550000.00,'USD',2247500.00,'USD'),(2061,561,'Siddhant Bose','2025-10-01',320000.00,'USD',336000.00,'USD'),(2062,562,'Kavita Shekar','2025-10-01',890000.00,'USD',1290500.00,'USD'),(2063,563,'Ritvik Aggarwal','2025-10-01',540000.00,'USD',702000.00,'USD'),(2064,564,'Aman Kapoor','2025-10-01',780000.00,'USD',1131000.00,'USD'),(2065,565,'Ishita Sharma','2025-10-01',1050000.00,'USD',1522500.00,'USD'),(2066,566,'Rahul Verma','2025-10-01',620000.00,'USD',806000.00,'USD'),(2067,567,'Neha Nair','2025-10-01',1480000.00,'USD',2146000.00,'USD'),(2068,568,'Arnav Mehta','2025-10-01',740000.00,'USD',962000.00,'USD'),(2069,569,'Priyanshi Rao','2025-10-01',950000.00,'USD',1377500.00,'USD'),(2070,570,'Saurabh Sethi','2025-10-01',520000.00,'USD',624000.00,'USD'),(2071,571,'Meera Iyer','2025-10-01',700000.00,'USD',1015000.00,'USD'),(2072,572,'Vikrant Malhotra','2025-10-01',880000.00,'USD',1144000.00,'USD'),(2073,573,'Tanvi Menon','2025-10-01',660000.00,'USD',957000.00,'USD'),(2074,574,'Nitesh Bhat','2025-10-01',1520000.00,'USD',2204000.00,'USD'),(2075,575,'Deepak Kulkarni','2025-10-01',760000.00,'USD',988000.00,'USD'),(2076,576,'Pooja Deshmukh','2025-10-01',990000.00,'USD',1435500.00,'USD'),(2077,577,'Harshita Chawla','2025-10-01',490000.00,'USD',588000.00,'USD'),(2078,578,'Aditya Nambiar','2025-10-01',690000.00,'USD',1000500.00,'USD'),(2079,579,'Manasi Joshi','2025-10-01',820000.00,'USD',1066000.00,'USD'),(2080,580,'Shreyansh Gupta','2025-10-01',1580000.00,'USD',2291000.00,'USD'),(2081,581,'Siddhi Bose','2025-10-01',300000.00,'USD',315000.00,'USD'),(2082,582,'Akash Sharma','2025-10-01',760000.00,'USD',1102000.00,'USD'),(2083,583,'Riya Nair','2025-10-01',980000.00,'USD',1421000.00,'USD'),(2084,584,'Sameer Verma','2025-10-01',600000.00,'USD',780000.00,'USD'),(2085,585,'Ananya Mehta','2025-10-01',1500000.00,'USD',2175000.00,'USD'),(2086,586,'Karan Rao','2025-10-01',740000.00,'USD',962000.00,'USD'),(2087,587,'Pallavi Iyer','2025-10-01',920000.00,'USD',1334000.00,'USD'),(2088,588,'Varun Sethi','2025-10-01',520000.00,'USD',624000.00,'USD'),(2089,589,'Meenakshi Menon','2025-10-01',700000.00,'USD',1015000.00,'USD'),(2090,590,'Vikram Malhotra','2025-10-01',850000.00,'USD',1105000.00,'USD'),(2091,591,'Tanisha Kulkarni','2025-10-01',650000.00,'USD',942500.00,'USD'),(2092,592,'Naveen Bhat','2025-10-01',1450000.00,'USD',2102500.00,'USD'),(2093,593,'Divya Kapoor','2025-10-01',760000.00,'USD',988000.00,'USD'),(2094,594,'Prakash Reddy','2025-10-01',1000000.00,'USD',1450000.00,'USD'),(2095,595,'Harini Chawla','2025-10-01',480000.00,'USD',576000.00,'USD'),(2096,596,'Adarsh Joshi','2025-10-01',680000.00,'USD',986000.00,'USD'),(2097,597,'Manav Nambiar','2025-10-01',820000.00,'USD',1066000.00,'USD'),(2098,598,'Shivani Gupta','2025-10-01',310000.00,'USD',325500.00,'USD'),(2999,499,'Nitin Kumar','2025-11-01',12000000.00,'USD',15000000.00,'USD'),(3000,500,'Raj Sharma','2025-11-01',4000000.00,'USD',3550000.00,'USD'),(3001,501,'Ravi Kumar','2025-11-01',1200000.00,'USD',1560000.00,'USD'),(3002,502,'Jayant Pillai','2025-11-01',680000.00,'USD',884000.00,'USD'),(3003,503,'Aarav Mehta','2025-11-01',1200000.00,'USD',1560000.00,'USD'),(3004,504,'Neha Sharma','2025-11-01',800000.00,'USD',976000.00,'USD'),(3005,505,'Rohan Iyer','2025-11-01',300000.00,'USD',138000.00,'USD'),(3006,506,'Ananya Gupta','2025-11-01',1200000.00,'USD',1560000.00,'USD'),(3007,507,'Vikram Singh','2025-11-01',850000.00,'USD',1045500.00,'USD'),(3008,508,'Shreya Bose','2025-11-01',300000.00,'USD',138000.00,'USD'),(3009,509,'Aditya Joshi','2025-11-01',950000.00,'USD',1235000.00,'USD'),(3010,510,'Pooja Desai','2025-11-01',500000.00,'USD',565000.00,'USD'),(3011,511,'Siddharth Rao','2025-11-01',1300000.00,'USD',1690000.00,'USD'),(3012,512,'Meera Iqbal','2025-11-01',820000.00,'USD',984000.00,'USD'),(3013,513,'Arjun Chatterjee','2025-11-01',320000.00,'USD',147200.00,'USD'),(3014,514,'Kavya Menon','2025-11-01',1000000.00,'USD',1300000.00,'USD'),(3015,515,'Harsh Patel','2025-11-01',520000.00,'USD',588000.00,'USD'),(3016,516,'Isha Kulkarni','2025-11-01',700000.00,'USD',910000.00,'USD'),(3017,517,'Nikhil Bansal','2025-11-01',980000.00,'USD',1274000.00,'USD'),(3018,518,'Tanya Sood','2025-11-01',600000.00,'USD',732000.00,'USD'),(3019,519,'Rahul Nambiar','2025-11-01',1450000.00,'USD',1885000.00,'USD'),(3020,520,'Simran Kaur','2025-11-01',280000.00,'USD',128800.00,'USD'),(3021,521,'Ritika Malhotra','2025-11-01',920000.00,'USD',1196000.00,'USD'),(3022,522,'Manish Sethi','2025-11-01',750000.00,'USD',915000.00,'USD'),(3023,523,'Deepa Reddy','2025-11-01',480000.00,'USD',542400.00,'USD'),(3024,524,'Yashwanth Shekar','2025-11-01',1500000.00,'USD',1950000.00,'USD'),(3025,525,'Sanya Kapoor','2025-11-01',890000.00,'USD',1157000.00,'USD'),(3026,526,'Pranav Das','2025-11-01',760000.00,'USD',912000.00,'USD'),(3027,527,'Aditi Saxena','2025-11-01',510000.00,'USD',576000.00,'USD'),(3028,528,'Karthik Narayan','2025-11-01',1550000.00,'USD',2015000.00,'USD'),(3029,529,'Nandini Pillai','2025-11-01',310000.00,'USD',142600.00,'USD'),(3030,530,'Akhil Khanna','2025-11-01',940000.00,'USD',1222000.00,'USD'),(3031,531,'Divya Bhatia','2025-11-01',780000.00,'USD',936000.00,'USD'),(3032,532,'Sameer Kulkarni','2025-11-01',520000.00,'USD',588000.00,'USD'),(3033,533,'Keerthi Krishnan','2025-11-01',1600000.00,'USD',2080000.00,'USD'),(3034,534,'Varun Aggarwal','2025-11-01',290000.00,'USD',133400.00,'USD'),(3035,535,'Ankita Roy','2025-11-01',910000.00,'USD',1183000.00,'USD'),(3036,536,'Rishabh Tiwari','2025-11-01',740000.00,'USD',888000.00,'USD'),(3037,537,'Pallavi Nanda','2025-11-01',650000.00,'USD',845000.00,'USD'),(3038,538,'Omkar Jadhav','2025-11-01',990000.00,'USD',1287000.00,'USD'),(3039,539,'Shalini Suresh','2025-11-01',800000.00,'USD',976000.00,'USD'),(3040,540,'Abhishek Dutta','2025-11-01',540000.00,'USD',610200.00,'USD'),(3041,541,'Megha Jain','2025-11-01',1500000.00,'USD',1950000.00,'USD'),(3042,542,'Suraj Prakash','2025-11-01',720000.00,'USD',936000.00,'USD'),(3043,543,'Tamanna Farooq','2025-11-01',860000.00,'USD',1053500.00,'USD'),(3044,544,'Arjun Nair','2025-11-01',720000.00,'USD',957600.00,'USD'),(3045,545,'Priya Iyer','2025-11-01',980000.00,'USD',1274000.00,'USD'),(3046,546,'Rohan Verma','2025-11-01',600000.00,'USD',786000.00,'USD'),(3047,547,'Megha Sharma','2025-11-01',1500000.00,'USD',1965000.00,'USD'),(3048,548,'Kunal Mehta','2025-11-01',740000.00,'USD',962000.00,'USD'),(3049,549,'Anjali Rao','2025-11-01',920000.00,'USD',1214400.00,'USD'),(3050,550,'Deepak Sethi','2025-11-01',520000.00,'USD',650000.00,'USD'),(3051,551,'Simran Kapoor','2025-11-01',700000.00,'USD',889000.00,'USD'),(3052,552,'Vivek Malhotra','2025-11-01',850000.00,'USD',1096500.00,'USD'),(3053,553,'Tanya Menon','2025-11-01',650000.00,'USD',845000.00,'USD'),(3054,554,'Nikhil Bhat','2025-11-01',1450000.00,'USD',1902400.00,'USD'),(3055,555,'Neeraj Kulkarni','2025-11-01',760000.00,'USD',1003200.00,'USD'),(3056,556,'Pooja Reddy','2025-11-01',1000000.00,'USD',1310000.00,'USD'),(3057,557,'Harshit Chawla','2025-11-01',480000.00,'USD',619200.00,'USD'),(3058,558,'Aditi Nambiar','2025-11-01',680000.00,'USD',891200.00,'USD'),(3059,559,'Manav Joshi','2025-11-01',800000.00,'USD',1048000.00,'USD'),(3060,560,'Shreya Gupta','2025-11-01',1550000.00,'USD',2015000.00,'USD'),(3061,561,'Siddhant Bose','2025-11-01',320000.00,'USD',342400.00,'USD'),(3062,562,'Kavita Shekar','2025-11-01',890000.00,'USD',1165800.00,'USD'),(3063,563,'Ritvik Aggarwal','2025-11-01',540000.00,'USD',702000.00,'USD'),(3064,564,'Aman Kapoor','2025-11-01',780000.00,'USD',1014000.00,'USD'),(3065,565,'Ishita Sharma','2025-11-01',1050000.00,'USD',1375500.00,'USD'),(3066,566,'Rahul Verma','2025-11-01',620000.00,'USD',800000.00,'USD'),(3067,567,'Neha Nair','2025-11-01',1480000.00,'USD',1932000.00,'USD'),(3068,568,'Arnav Mehta','2025-11-01',740000.00,'USD',962000.00,'USD'),(3069,569,'Priyanshi Rao','2025-11-01',950000.00,'USD',1254000.00,'USD'),(3070,570,'Saurabh Sethi','2025-11-01',520000.00,'USD',655200.00,'USD'),(3071,571,'Meera Iyer','2025-11-01',700000.00,'USD',910000.00,'USD'),(3072,572,'Vikrant Malhotra','2025-11-01',880000.00,'USD',1144000.00,'USD'),(3073,573,'Tanvi Menon','2025-11-01',660000.00,'USD',851400.00,'USD'),(3074,574,'Nitesh Bhat','2025-11-01',1520000.00,'USD',2017600.00,'USD'),(3075,575,'Deepak Kulkarni','2025-11-01',760000.00,'USD',988000.00,'USD'),(3076,576,'Pooja Deshmukh','2025-11-01',990000.00,'USD',1296900.00,'USD'),(3077,577,'Harshita Chawla','2025-11-01',490000.00,'USD',637000.00,'USD'),(3078,578,'Aditya Nambiar','2025-11-01',690000.00,'USD',897000.00,'USD'),(3079,579,'Manasi Joshi','2025-11-01',820000.00,'USD',1074200.00,'USD'),(3080,580,'Shreyansh Gupta','2025-11-01',1580000.00,'USD',2054000.00,'USD'),(3081,581,'Siddhi Bose','2025-11-01',300000.00,'USD',321000.00,'USD'),(3082,582,'Akash Sharma','2025-11-01',760000.00,'USD',988000.00,'USD'),(3083,583,'Riya Nair','2025-11-01',980000.00,'USD',1283800.00,'USD'),(3084,584,'Sameer Verma','2025-11-01',600000.00,'USD',780000.00,'USD'),(3085,585,'Ananya Mehta','2025-11-01',1500000.00,'USD',1995000.00,'USD'),(3086,586,'Karan Rao','2025-11-01',740000.00,'USD',969400.00,'USD'),(3087,587,'Pallavi Iyer','2025-11-01',920000.00,'USD',1205200.00,'USD'),(3088,588,'Varun Sethi','2025-11-01',520000.00,'USD',665600.00,'USD'),(3089,589,'Meenakshi Menon','2025-11-01',700000.00,'USD',896000.00,'USD'),(3090,590,'Vikram Malhotra','2025-11-01',850000.00,'USD',1122000.00,'USD'),(3091,591,'Tanisha Kulkarni','2025-11-01',650000.00,'USD',845000.00,'USD'),(3092,592,'Naveen Bhat','2025-11-01',1450000.00,'USD',1937200.00,'USD'),(3093,593,'Divya Kapoor','2025-11-01',760000.00,'USD',995600.00,'USD'),(3094,594,'Prakash Reddy','2025-11-01',1000000.00,'USD',1330000.00,'USD'),(3095,595,'Harini Chawla','2025-11-01',480000.00,'USD',624000.00,'USD'),(3096,596,'Adarsh Joshi','2025-11-01',680000.00,'USD',904400.00,'USD'),(3097,597,'Manav Nambiar','2025-11-01',820000.00,'USD',1074200.00,'USD'),(3098,598,'Shivani Gupta','2025-11-01',310000.00,'USD',328600.00,'USD'),(3999,499,'Nitin Kumar','2025-12-01',12000000.00,'USD',12004500.00,'USD'),(4000,500,'Raj Sharma','2025-12-01',4000000.00,'USD',7550000.00,'USD'),(4001,501,'Ravi Kumar','2025-12-01',1200000.00,'USD',1740000.00,'USD'),(4002,502,'Jayant Pillai','2025-12-01',680000.00,'USD',986000.00,'USD'),(4003,503,'Aarav Mehta','2025-12-01',1200000.00,'USD',1740000.00,'USD'),(4004,504,'Neha Sharma','2025-12-01',800000.00,'USD',1040000.00,'USD'),(4005,505,'Rohan Iyer','2025-12-01',300000.00,'USD',171000.00,'USD'),(4006,506,'Ananya Gupta','2025-12-01',1200000.00,'USD',1740000.00,'USD'),(4007,507,'Vikram Singh','2025-12-01',850000.00,'USD',1147500.00,'USD'),(4008,508,'Shreya Bose','2025-12-01',300000.00,'USD',171000.00,'USD'),(4009,509,'Aditya Joshi','2025-12-01',950000.00,'USD',1406000.00,'USD'),(4010,510,'Pooja Desai','2025-12-01',500000.00,'USD',625000.00,'USD'),(4011,511,'Siddharth Rao','2025-12-01',1300000.00,'USD',1911000.00,'USD'),(4012,512,'Meera Iqbal','2025-12-01',820000.00,'USD',1123400.00,'USD'),(4013,513,'Arjun Chatterjee','2025-12-01',320000.00,'USD',182400.00,'USD'),(4014,514,'Kavya Menon','2025-12-01',1000000.00,'USD',1470000.00,'USD'),(4015,515,'Harsh Patel','2025-12-01',520000.00,'USD',676000.00,'USD'),(4016,516,'Isha Kulkarni','2025-12-01',700000.00,'USD',1001000.00,'USD'),(4017,517,'Nikhil Bansal','2025-12-01',980000.00,'USD',1450400.00,'USD'),(4018,518,'Tanya Sood','2025-12-01',600000.00,'USD',828000.00,'USD'),(4019,519,'Rahul Nambiar','2025-12-01',1450000.00,'USD',2131500.00,'USD'),(4020,520,'Simran Kaur','2025-12-01',280000.00,'USD',159600.00,'USD'),(4021,521,'Ritika Malhotra','2025-12-01',920000.00,'USD',1352400.00,'USD'),(4022,522,'Manish Sethi','2025-12-01',750000.00,'USD',1065000.00,'USD'),(4023,523,'Deepa Reddy','2025-12-01',480000.00,'USD',624000.00,'USD'),(4024,524,'Yashwanth Shekar','2025-12-01',1500000.00,'USD',2205000.00,'USD'),(4025,525,'Sanya Kapoor','2025-12-01',890000.00,'USD',1326100.00,'USD'),(4026,526,'Pranav Das','2025-12-01',760000.00,'USD',1064000.00,'USD'),(4027,527,'Aditi Saxena','2025-12-01',510000.00,'USD',663000.00,'USD'),(4028,528,'Karthik Narayan','2025-12-01',1550000.00,'USD',2278500.00,'USD'),(4029,529,'Nandini Pillai','2025-12-01',310000.00,'USD',176700.00,'USD'),(4030,530,'Akhil Khanna','2025-12-01',940000.00,'USD',1410000.00,'USD'),(4031,531,'Divya Bhatia','2025-12-01',780000.00,'USD',1092000.00,'USD'),(4032,532,'Sameer Kulkarni','2025-12-01',520000.00,'USD',676000.00,'USD'),(4033,533,'Keerthi Krishnan','2025-12-01',1600000.00,'USD',2352000.00,'USD'),(4034,534,'Varun Aggarwal','2025-12-01',290000.00,'USD',165300.00,'USD'),(4035,535,'Ankita Roy','2025-12-01',910000.00,'USD',1337700.00,'USD'),(4036,536,'Rishabh Tiwari','2025-12-01',740000.00,'USD',1036000.00,'USD'),(4037,537,'Pallavi Nanda','2025-12-01',650000.00,'USD',936000.00,'USD'),(4038,538,'Omkar Jadhav','2025-12-01',990000.00,'USD',1465200.00,'USD'),(4039,539,'Shalini Suresh','2025-12-01',800000.00,'USD',1080000.00,'USD'),(4040,540,'Abhishek Dutta','2025-12-01',540000.00,'USD',702000.00,'USD'),(4041,541,'Megha Jain','2025-12-01',1500000.00,'USD',2205000.00,'USD'),(4042,542,'Suraj Prakash','2025-12-01',720000.00,'USD',1029600.00,'USD'),(4043,543,'Tamanna Farooq','2025-12-01',860000.00,'USD',1161000.00,'USD'),(4044,544,'Arjun Nair','2025-12-01',720000.00,'USD',1008000.00,'USD'),(4045,545,'Priya Iyer','2025-12-01',980000.00,'USD',1372000.00,'USD'),(4046,546,'Rohan Verma','2025-12-01',600000.00,'USD',822000.00,'USD'),(4047,547,'Megha Sharma','2025-12-01',1500000.00,'USD',2085000.00,'USD'),(4048,548,'Kunal Mehta','2025-12-01',740000.00,'USD',999000.00,'USD'),(4049,549,'Anjali Rao','2025-12-01',920000.00,'USD',1288000.00,'USD'),(4050,550,'Deepak Sethi','2025-12-01',520000.00,'USD',676000.00,'USD'),(4051,551,'Simran Kapoor','2025-12-01',700000.00,'USD',952000.00,'USD'),(4052,552,'Vivek Malhotra','2025-12-01',850000.00,'USD',1147500.00,'USD'),(4053,553,'Tanya Menon','2025-12-01',650000.00,'USD',877500.00,'USD'),(4054,554,'Nikhil Bhat','2025-12-01',1450000.00,'USD',1997500.00,'USD'),(4055,555,'Neeraj Kulkarni','2025-12-01',760000.00,'USD',1033600.00,'USD'),(4056,556,'Pooja Reddy','2025-12-01',1000000.00,'USD',1370000.00,'USD'),(4057,557,'Harshit Chawla','2025-12-01',480000.00,'USD',643200.00,'USD'),(4058,558,'Aditi Nambiar','2025-12-01',680000.00,'USD',924800.00,'USD'),(4059,559,'Manav Joshi','2025-12-01',800000.00,'USD',1120000.00,'USD'),(4060,560,'Shreya Gupta','2025-12-01',1550000.00,'USD',2149000.00,'USD'),(4061,561,'Siddhant Bose','2025-12-01',320000.00,'USD',352000.00,'USD'),(4062,562,'Kavita Shekar','2025-12-01',890000.00,'USD',1223200.00,'USD'),(4063,563,'Ritvik Aggarwal','2025-12-01',540000.00,'USD',734400.00,'USD'),(4064,564,'Aman Kapoor','2025-12-01',780000.00,'USD',1053000.00,'USD'),(4065,565,'Ishita Sharma','2025-12-01',1050000.00,'USD',1459500.00,'USD'),(4066,566,'Rahul Verma','2025-12-01',620000.00,'USD',837000.00,'USD'),(4067,567,'Neha Nair','2025-12-01',1480000.00,'USD',2057200.00,'USD'),(4068,568,'Arnav Mehta','2025-12-01',740000.00,'USD',1013800.00,'USD'),(4069,569,'Priyanshi Rao','2025-12-01',950000.00,'USD',1292000.00,'USD'),(4070,570,'Saurabh Sethi','2025-12-01',520000.00,'USD',681200.00,'USD'),(4071,571,'Meera Iyer','2025-12-01',700000.00,'USD',959000.00,'USD'),(4072,572,'Vikrant Malhotra','2025-12-01',880000.00,'USD',1205600.00,'USD'),(4073,573,'Tanvi Menon','2025-12-01',660000.00,'USD',884400.00,'USD'),(4074,574,'Nitesh Bhat','2025-12-01',1520000.00,'USD',2128000.00,'USD'),(4075,575,'Deepak Kulkarni','2025-12-01',760000.00,'USD',1033600.00,'USD'),(4076,576,'Pooja Deshmukh','2025-12-01',990000.00,'USD',1366200.00,'USD'),(4077,577,'Harshita Chawla','2025-12-01',490000.00,'USD',666400.00,'USD'),(4078,578,'Aditya Nambiar','2025-12-01',690000.00,'USD',952200.00,'USD'),(4079,579,'Manasi Joshi','2025-12-01',820000.00,'USD',1148000.00,'USD'),(4080,580,'Shreyansh Gupta','2025-12-01',1580000.00,'USD',2212000.00,'USD'),(4081,581,'Siddhi Bose','2025-12-01',300000.00,'USD',330000.00,'USD'),(4082,582,'Akash Sharma','2025-12-01',760000.00,'USD',1064000.00,'USD'),(4083,583,'Riya Nair','2025-12-01',980000.00,'USD',1362200.00,'USD'),(4084,584,'Sameer Verma','2025-12-01',600000.00,'USD',810000.00,'USD'),(4085,585,'Ananya Mehta','2025-12-01',1500000.00,'USD',2100000.00,'USD'),(4086,586,'Karan Rao','2025-12-01',740000.00,'USD',1021200.00,'USD'),(4087,587,'Pallavi Iyer','2025-12-01',920000.00,'USD',1278800.00,'USD'),(4088,588,'Varun Sethi','2025-12-01',520000.00,'USD',686400.00,'USD'),(4089,589,'Meenakshi Menon','2025-12-01',700000.00,'USD',952000.00,'USD'),(4090,590,'Vikram Malhotra','2025-12-01',850000.00,'USD',1164500.00,'USD'),(4091,591,'Tanisha Kulkarni','2025-12-01',650000.00,'USD',897000.00,'USD'),(4092,592,'Naveen Bhat','2025-12-01',1450000.00,'USD',2030000.00,'USD'),(4093,593,'Divya Kapoor','2025-12-01',760000.00,'USD',1033600.00,'USD'),(4094,594,'Prakash Reddy','2025-12-01',1000000.00,'USD',1380000.00,'USD'),(4095,595,'Harini Chawla','2025-12-01',480000.00,'USD',648000.00,'USD'),(4096,596,'Adarsh Joshi','2025-12-01',680000.00,'USD',938400.00,'USD'),(4097,597,'Manav Nambiar','2025-12-01',820000.00,'USD',1148000.00,'USD'),(4098,598,'Shivani Gupta','2025-12-01',310000.00,'USD',341000.00,'USD');
/*!40000 ALTER TABLE `revenue` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `role`
--

DROP TABLE IF EXISTS `role`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `role` (
  `Access_ID` int NOT NULL,
  `Role_Name` varchar(50) NOT NULL,
  PRIMARY KEY (`Access_ID`),
  UNIQUE KEY `Role_Name` (`Role_Name`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `role`
--

LOCK TABLES `role` WRITE;
/*!40000 ALTER TABLE `role` DISABLE KEYS */;
INSERT INTO `role` VALUES (1,'Super');
/*!40000 ALTER TABLE `role` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Dumping events for database 'intern_work'
--

--
-- Dumping routines for database 'intern_work'
--
/*!40103 SET TIME_ZONE=@OLD_TIME_ZONE */;

/*!40101 SET SQL_MODE=@OLD_SQL_MODE */;
/*!40014 SET FOREIGN_KEY_CHECKS=@OLD_FOREIGN_KEY_CHECKS */;
/*!40014 SET UNIQUE_CHECKS=@OLD_UNIQUE_CHECKS */;
/*!40101 SET CHARACTER_SET_CLIENT=@OLD_CHARACTER_SET_CLIENT */;
/*!40101 SET CHARACTER_SET_RESULTS=@OLD_CHARACTER_SET_RESULTS */;
/*!40101 SET COLLATION_CONNECTION=@OLD_COLLATION_CONNECTION */;
/*!40111 SET SQL_NOTES=@OLD_SQL_NOTES */;

-- Dump completed on 2026-01-28 11:32:36
