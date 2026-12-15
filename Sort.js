function Sort(arr)
{
    let temp = 0
    for(let i=0; i<arr.length; i++)
    {
        
        for(let j=i+1; j<arr.length; j++)
        {
            
            if(arr[i]<arr[j])
            {
                temp = arr[j];
                arr[j] = arr[i];
                arr[i] = temp;
            }
        }
    }

    return console.log(arr);
}

Sort([1,2,7,4,6,5]);