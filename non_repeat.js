function non_rep(txt)
{
    let text = "";
    for(let i= 0; i<txt.length;i++)
    {
        let count = 0
        for(let j= 0; j<txt.length;j++)
        {
            if(txt[i]===txt[j])
            {
                count += 1;
            }
        }

        if(count === 1)
        {
            text = txt[i];
            break;
        }

    }

    return console.log(text);
}

non_rep("arrays");