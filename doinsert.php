<?php

//show errors
error_reporting(E_ALL);
INI_SET('display_errors',1);

//Include database connection
Include 'conf.php';

//get from data
$Name=$_POST['Name'];
$Email=$_POST['Email'];
$Message=$_POST['Message'];


$sql= "INSERT INTO contact_us(Name,Email,Message) values
('$Name','$Email','$Message')";

//execute query
$result=mysqli_query($conn,$sql);

//check result
if ($result)
{
echo "New Record Created Succesfully";
}
else
{
echo "Error:".mysqli_error ($conn);

}
//close connection
mysqli_close ($conn);
?>