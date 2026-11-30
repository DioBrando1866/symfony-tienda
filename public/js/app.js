(function () {
    const infoProduct = $("#infoProduct");
    const cartModal = $("#cart-modal");

    // --- MODAL INFO PRODUCTO (Ojo) ---
    $(document).on("click", "a.open-info-product", function (event) {
        event.preventDefault();
        const id = $(this).attr('data-id');

        fetch(`/api/productos/${id}`)
            .then(response => {
                if (!response.ok) throw new Error(`Error HTTP: ${response.status}`);
                return response.json();
            })
            .then(data => {
                infoProduct.find("#productName").text(data.name);
                infoProduct.find("#productPrice").text(data.price);
                infoProduct.find("#productPhoto").attr("src", "/img/" + data.photo);
                infoProduct.modal('show');
            })
            .catch(error => console.error('Error al cargar el producto:', error));
    });

    $(".closeInfoProduct").click(function () {
        infoProduct.modal('hide');
    });

    // --- MODAL CARRITO (Carrito) ---
    $(document).on("click", "a.add-to-cart", function (event) {
        event.preventDefault();
        const id = $(this).attr('data-id');

        fetch(`/api/productos/${id}`)
            .then(response => {
                if (!response.ok) throw new Error(`Error HTTP: ${response.status}`);
                return response.json();
            })
            .then(data => {
                cartModal.find(".name").text(data.name);
                cartModal.find("img").attr("src", "/img/" + data.photo);
                cartModal.find("#quantity").val(1);
                cartModal.find(".update").attr("data-id", data.id);
                cartModal.modal('show');
            })
            .catch(error => console.error('Error al añadir al carrito:', error));
    });

    $(".closeCart").click(function () {
        cartModal.modal('hide');
    });
})();