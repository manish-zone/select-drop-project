function dropItems() {

    let selected = document.querySelectorAll(
        "input[type='checkbox']:checked"
    );

    let services=document.querySelectorAll(
        "input[type='checkbox']"
    );
    let allServices=[];
    services.forEach(item => {
        allServices.push(item.value);
    }); 
    console.log("All Services:");
    console.log(allServices);

    if (selected.length != 5) {
        alert("Please select 5 services");
        return;
    }
    let dropArea = document.getElementById("dropArea");
    // remove old items
    dropArea.innerHTML = "<h2>Dropped Services</h2>";
    let data = [];
    selected.forEach(item => {
        let p = document.createElement("p");
        p.innerHTML = item.value;
        dropArea.appendChild(p);
        data.push(item.value);
    });
    // console output
    console.log("Dropped Area Services Details:");
    console.log(data);
}