const form=document.getElementById("settingsForm");


// Load existing settings

fetch("/api/settings")
.then(res=>res.json())
.then(data=>{

    shopName.value=data.shopName || "";
    ownerName.value=data.ownerName || "";
    mobile.value=data.mobile || "";
    gstNumber.value=data.gstNumber || "";
    address.value=data.address || "";
    invoicePrefix.value=data.invoicePrefix || "";
    footer.value=data.footer || "";

    gstEnabled.checked=data.gstEnabled==1;

});



// Save settings

form.addEventListener("submit",function(e){

    e.preventDefault();


    const data={

        shopName:shopName.value,

        ownerName:ownerName.value,

        mobile:mobile.value,

        gstNumber:gstNumber.value,

        address:address.value,

        invoicePrefix:invoicePrefix.value,

        footer:footer.value,

        gstEnabled:
        gstEnabled.checked ? 1:0

    };


    fetch("/api/settings",
    {

        method:"POST",

        headers:{
            "Content-Type":"application/json"
        },

        body:JSON.stringify(data)

    })

    .then(res=>res.json())

    .then(result=>{

        alert(result.message);

    });


});