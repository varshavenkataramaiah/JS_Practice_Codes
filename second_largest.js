function second(arr)
{
    let large = -Infinity;
    let sec = -Infinity;
    for(let j=0; j<arr.length; j++)
    {
            if(arr[j] > large)
            {
                large = arr[j];
            }
    }

    for(let i=0; i<arr.length; i++)
    {
        if(arr[i] > sec && arr[i] != large)
        {
            sec = arr[i];
        }  
    }

    return console.log(large, sec);

}

second([1,4,5,6,-7,-4,7]);