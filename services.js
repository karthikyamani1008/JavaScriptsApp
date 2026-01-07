//api calling logic with async and await
const getDetails = async() => {

    //request data gathering logic
    let userid = document.getElementById("userid").value;
    let para = document.getElementById("simple");
    let res = document.getElementById("sample");

    //validation logic
    if (userid == "") {
        alert("please enter user id");
        return;
    }
    para.style.display = "block";

    //business logic
    try {
        await Promise.all {
            [fetch] 4 }
    } catch {
        res.innerHTML = "<h3 something went wrong>";
    }
}