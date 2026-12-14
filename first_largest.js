function first(arr)
{
    let large = -Infinity
    for(let i=0; i<arr.length; i++)
    {
        if(arr[i] > large)
        {
            large = arr[i];
        }

    }

    return console.log(large);

}

first([1,4,5,6,7,-7,-4]);
