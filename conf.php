<?php
$server="localhost";
$username="root";
$password="";
$dbname="ceylon_tea";

//create connection
$conn = mysqli_connect($server,$username,$password,$dbname);


// create connection
if(!$conn)
{
	die("connection failed".mysqli_connect_error());
}
?>