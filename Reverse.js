function Rev(txt)
{
    let rever = "" ;
    for(let i=txt.length-1; i>=0; i--)
    {
        rever += txt[i];
    }

    return rever;
}

console.log(Rev("reverse the string"));