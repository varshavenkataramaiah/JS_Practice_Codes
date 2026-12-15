function rev_word(sentence)
{
    let word = "";
    let rev ="";
    for(let i=0;i<sentence.length;i++)
    {
        if(sentence[i] !== " ")
        {
            word = sentence[i] + word;
        }

        else
        {
            rev += word + " ";
            word = "";
        }
    }
    rev += word;

    console.log(rev);

}

rev_word("I am Varsha");