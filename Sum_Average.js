function Sum_Average(arr)
{
    let sum = 0;
    let average = 0;
    for(let i = 0; i < arr.length; i++)
    {
        sum += arr[i];
    }
    average = sum/arr.length ;
    return console.log(`Sum = ${sum}, Average = ${average}`);
}


Sum_Average([1,2,3,4,5]);