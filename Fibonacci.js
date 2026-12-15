function Fibonacci(n)
{
    let fib = [0,1];
    for(let i=2; i<n; i++)
    {
        let sum = fib[i-2] + fib[i-1];
        fib[fib.length] = sum
    }

    return console.log(fib);
}

Fibonacci(10);
