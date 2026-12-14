function frequent(txt)
{
    let freq = 0
    let freq_char = ""
    for(let i=0;i<txt.length;i++)
    {
        let count = 0

        for(let j=0; j<txt.length;j++)
        {
            if(txt[i]===txt[j])
            {
                count += 1;
            }
        }

        if(count >= freq)
        {
            freq = count
            freq_char = txt[i]
        }


    }

    return console.log(freq_char);
}


frequent("ubiquitous");