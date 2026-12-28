<?php
$servername="localhost";
$username="root";
$password="";
$dbname="ceylon_tea";

//create connection
$conn=mysqli_connect ($servername,$username,$password,$dbname);

if(!$conn){
die("connection failed:"
.mysqli_connect_error);

}

$sql= "INSERT INTO contact_us(Name,Email,Message) values
('$Name','$Email',$Message')";

if(mysqli_query($conn,$sql)){
echo "New Record Created Succesfully";
} else
{
echo "error:" .$sql." <br>"
.mysqli_error($conn);
}

mysqli_close($conn);
?>