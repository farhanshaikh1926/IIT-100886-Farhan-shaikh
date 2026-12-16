create database mern_web_db;
use mern_web_db;
-- create table department--
create table department(dep_id int primary key auto_increment,
depname varchar(50) unique not null,location varchar(50) not null);
-- crete table user
create table users(id int primary key auto_increment,
fname varchar(50) not null , 
lname varchar(50) not null,
email varchar(100) unique not null,
phone varchar(13) not null,
city varchar(50) not null,
role enum('Admin','staff') default 'staff',
is_active boolean default true,
dep_id int,foreign key(dep_id) references department(dep_id),
created_at timestamp default current_timestamp);

insert into department values
(1,'IT','pune'),
(2,'HR','Mumbai'),
(3,'FINANCE','nashik'),
(4,'MARKETING','nagpur'),
(5,'SALES','kolhapur');

insert into users
(fname, lname, email, phone, city, role, dep_id)
values
('rahul','patil','rahul@example.com','9000000001','pune','Admin',1),
('priya','sharma','priya@example.com','9000000002','mumbai','staff',2),
('amit','deshmukh','amit@example.com','9000000003','pune','staff',1),
('sneha','joshi','sneha@example.com','9000000004','nashik','staff',3),
('rohan','shinde','rohan@example.com','9000000005','mumbai','Admin',2),
('neha','pawar','neha@example.com','9000000006','pune','staff',1),
('akash','kadam','akash@example.com','9000000007','nagpur','staff',4),
('pooja','jadhav','pooja@example.com','9000000008','kolhapur','staff',5),
('aditya','more','aditya@example.com','9000000009','pune','staff',1),
('sakshi','kulkarni','sakshi@example.com','9000000010','mumbai','Admin',2);

select * from users;

-- display all the records from both department and users tables
select * from users u
join department d
on u.dep_id = d.dep_id;

-- 	display only fname,lname,email and phone number of all users
select fname,lname,email,phone
from users;

-- display all user belonging too pune
select * from users
where city = 'pune';

-- display all active staff belonging to pune
select * from users
where role = 'staff'
and city = 'pune';
 use mern_web_db;
-- display all users belonging to either mumbai or nashik
select * from users
where city = 'mumbai' or city ='nashik';

-- display all users in ascending order of thier firstname
select * from users
order by fname asc;

-- display the most five recently added users based on id 
select * from users
order by id desc
limit 5;

-- display the firstname ,lastname and department name of all users along with thier respective department
select u.fname,u.lname,d.depname
from users u
join department d
on u.dep_id = d.dep_id;

-- display the firstname,lastname,and emailof usersworking in it department
select u.fname,u.lname,u.email 
from users u 
inner join department d
on u.dep_id = d.dep_id
where depname = 'IT';

-- display firstname,lastname and department location of all users working in the it department
select u.fname,u.lname,d.location
from users u 
inner join department d 
on u.dep_id = d.dep_id
where depname = 'it';

-- display firstname,lastname and department name of all users having the admin role along with thier respective departments
select u.fname,u.lname,d.depname
from users u
inner join department d
on u.dep_id = d.dep_id
where role = 'admin'; 

-- display firstname,lastname and user city and department name of all user belonging to pune
select u.fname,u.lname,u.city,d.depname
from users u 
inner join department d
on u.dep_id = d.dep_id
where city ='pune'; 

-- display all users along  with thier department  names,sorted alphabetically by department name
select * from users u
inner join department d
on u.dep_id = d.dep_id
order by depname asc;


