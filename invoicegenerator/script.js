function downloadPDF(){

    const doc = new window.jspdf.jsPDF();

    // Get value from the inputs

    let name = document.getElementById("name").value;
    let mobile = document.getElementById("mobile").value;
    let invoice = document.getElementById("invoice").value;


    let pname = document.getElementById("pname").value;
    let ptype = document.getElementById("ptype").value;
    let qty = document.getElementById("qty").value;
    let price = document.getElementById("price").value;


    let cgst = document.getElementById("cgst").value;
    let sgst = document.getElementById("sgst").value;
    let total = document.getElementById("total").value;

    // title
    doc.setFontSize(16);
    doc.text("INVOICE", 105, 15, { align: "center" });

    doc.setFontSize(11);

    // customer details
    doc.text("Customer Details", 20, 30);
    doc.line(20, 32, 190, 32);

    doc.text(`Name: ${name}`, 20, 40);
    doc.text(`Mobile: ${mobile}`, 20, 48);
    doc.text(`Invoice No: ${invoice}`, 20, 56);

    // product details
    doc.text("Product Details", 20, 70);
    doc.line(20, 72, 190, 72);

    doc.text(`Product Name: ${pname}`, 20, 80);
    doc.text(`Product Type: ${ptype}`, 20, 88);
    doc.text(`Quantity: ${qty}`, 20, 96);
    doc.text(`Price: Rs ${price}`, 20, 104);

    // tax & total
    doc.text("Tax Details", 20, 118);
    doc.line(20, 120, 190, 120);

    doc.text(`SGST: ${sgst}%`, 20, 128);
    doc.text(`CGST: ${cgst}%`, 20, 136);

    doc.setFontSize(13);
    doc.text(`Total Amount:Rs ${total}`, 20, 150);

    // download
    doc.save("invoice.pdf");
}