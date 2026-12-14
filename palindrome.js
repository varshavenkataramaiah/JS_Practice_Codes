function palindrome(n)
{
    let num = n
    let rev = 0;
    let digit = 0;
    while(n > 0)
    {
        console.log(n);
        digit = n%10;
        rev = rev * 10 + digit;
        console.log(rev);
        n = Math.floor(n/10); 
        
    }

    if(rev == num)
    {
        console.log("Palindrome");
    }
    else
    {
        console.log("Not a Palindrome");
    }
    
    return rev;

}

palindrome(121);