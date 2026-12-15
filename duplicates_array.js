function rem_dup(arr)
{
    let array = [];
    for(let i =0 ; i < arr.length; i++)
    {
        let count = 0;
        for(let j = 0; j < array.length; j++)
        {
            if(arr[i] == array[j])
            {
                count += 1;
            }
        }

        if(count === 0)
        {
            array[array.length] = arr[i]
        }
    }

    return console.log(array);
}

rem_dup([1,3,2,5,3,4,1]);