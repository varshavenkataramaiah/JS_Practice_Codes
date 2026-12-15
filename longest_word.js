function word(sentence)
{
    let word = "";
    let long = "";
    for(let i=0;i<sentence.length;i++)
    {
        
        if(sentence[i] !== " ")
        {
            word += sentence[i];
        }
        else
        {
            if(word.length > long.length)
            {
                long = word;
            }
            word = "";
        }
    }
    if(word.length > long.length)
    {
        long = word;
    }
    return console.log(word);
}

word("I am learning Javascript");