function vowels(txt)
{
    let vowel = ['a','e','i','o','u'];
    let count = 0;
    for(let i=0; i<txt.length;i++)
    {
        for(let j=0; j<vowel.length;j++)
        {
            if(txt[i]==vowel[j])
            {
                count += 1;
            }
        }
    }

    return console.log(count);
}

vowels("ubiquitous");