function isPrime(n)
{
    let count = 0;
    if(n > 1)
    {
        for(i=2; i<n/2; i++)
        {
            
            if(n%i == 0)
            {
                count += 1;
            }
        }

        if(count < 1)
        {
            console.log(`${n} is prime`);
        }

        else 
        {
            console.log(`${n} is not prime`);
        }
    }

    return n;
    
}

isPrime(2);