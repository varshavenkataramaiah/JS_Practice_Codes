function duplicates(txt)
{
    let dup = "";
    for(let i=0;i<txt.length;i++)
    {
        let count = 0;
        for(let j=0; j<=dup.length;j++)
        {
            if(dup[j]==txt[i])
            {
                count += 1;
            }
        }

        if(count < 1)
        {
            dup += txt[i];
        }
    }

    return console.log(dup);
}

duplicates("ubiquitous");