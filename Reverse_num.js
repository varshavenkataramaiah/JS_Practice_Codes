function rev_num(n)
{
    let rem = 0;
    let rev = 0;
    while(n > 0)
    {
        rem = n%10;
        n = Math.floor(n/10);
        rev = rev * 10 + rem;

    }

    return console.log(rev)
}


rev_num(1234);