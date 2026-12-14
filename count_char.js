function counter(txt)
{
    for(let i=0; i<txt.length; i++)
    {
        let count = 0;
        let visited = false;
        for(let k=0;k<i;k++)
        {
            if(txt[k]===txt[i])
            {
                visited = true;
            }
        }

        if(visited)
        {
            continue;
        }

        for(let j=0;j<txt.length;j++)
        {
            if(txt[i]==txt[j])
            {
                count = count + 1;
            }
        }

        console.log(`${txt[i]} = ${count}`);
    }

    return txt;
}

counter("strings");







































