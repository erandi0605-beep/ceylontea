<?php
include 'conf.php';

$sql= "INSERT INTO contact_us(Name,Email,Message) values
('$Name','$Email','$Message')";

if(mysqli_query ($conn, $sql)){
echo "New Records Created";
}
else
{
	echo "error:" .mysqli_error ($conn);
}
?>