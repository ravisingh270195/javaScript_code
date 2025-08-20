const accountId = 12345;
let accountEmail = "rs@gmail.com";
var accountPassword = "121212";
accountCity = "delhi";
let accountState;


//accountId = 2;   //not allowed

console.log(accountId);

/*
Prefer not to use var
because of issue in block scope and functional scope
*/

accountEmail = "sr@gmail.com";
accountPassword = "212121";
accountCity = "Noida";

console.table([accountId, accountEmail, accountPassword, accountCity, accountState]);