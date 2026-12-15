function words(sentence)
{
    let space = 1;
    for(let i=0;i<sentence.length;i++)
    {
        if(sentence[i] === " ")
        {
            space += 1
        }
    }

    return console.log(space);

}

words("My name is Varsha");