function sum_digits(n)
{
    let sum = 0;
    let rem = 0;

    while(n > 0)
    {
        rem = n % 10;
        n = Math.floor(n/10);
        sum += rem;
    }

    return console.log(sum);
}

sum_digits(1234);