document
	.getElementById("exampleModalCenter")
	.addEventListener("shown.bs.modal", function () {
		document.getElementById("myInput")?.focus();
	});

document.getElementById("btnConfirmer").addEventListener("click", function () {
	const selectedValue = document.getElementById("itemSelect").value;

	if (selectedValue === "1") {
		window.location.href = "item1.html";
	} else if (selectedValue === "2") {
		window.location.href = "item2.html";
	} else if (selectedValue === "3") {
		window.location.href = "item3.html";
	} else {
		alert("Veuillez sélectionner un item.");
	}
});
