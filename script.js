function getBaseUrl() {
    return document.getElementById('baseUrl').value;
}

// Helper function to display response
function displayResponse(elementId, data, isError = false) {
    const container = document.getElementById(elementId);
    container.classList.add('show');
    
    if (isError) {
        container.classList.add('error');
        container.classList.remove('success');
    } else {
        container.classList.add('success');
        container.classList.remove('error');
    }
    
    const statusText = isError ? 'Error' : 'Success';
    container.innerHTML = `
        <div class="response-header">${statusText} Response:</div>
        <pre>${JSON.stringify(data, null, 2)}</pre>
    `;
}

// Helper function to show loading
function showLoading(elementId) {
    const container = document.getElementById(elementId);
    container.classList.add('show');
    container.innerHTML = '<div class="response-header">Loading<span class="loading"></span></div>';
}

// GET all products
async function getAllProducts() {
    const responseId = 'getAllResponse';
    showLoading(responseId);
    
    try {
        const response = await fetch(`${getBaseUrl()}/api/Products`);
        const data = await response.json();
        
        if (response.ok) {
            displayResponse(responseId, data);
        } else {
            displayResponse(responseId, data, true);
        }
    } catch (error) {
        displayResponse(responseId, { 
            error: error.message,
            message: 'Failed to connect to API. Make sure the API is running and the base URL is correct.'
        }, true);
    }
}

// POST create product
async function createProduct() {
    const responseId = 'postResponse';
    showLoading(responseId);
    
    const sku = document.getElementById('postSku').value;
    const name = document.getElementById('postName').value;
    const price = document.getElementById('postPrice').value;
    const description = document.getElementById('postDescription').value;
    const categoryId = document.getElementById('postCategoryId').value;
    const isAvailable = document.getElementById('postIsAvailable').value === 'true';
    
    if (!sku || !name || !price || !categoryId) {
        displayResponse(responseId, { 
            error: 'Validation Error',
            message: 'SKU, Name, Price, and Category ID are required fields'
        }, true);
        return;
    }
    
    const productData = {
        sku: sku,
        name: name,
        price: parseFloat(price),
        description: description,
        categoryId: parseInt(categoryId),
        isAvailable: isAvailable
    };
    
    try {
        const response = await fetch(`${getBaseUrl()}/api/Products`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify(productData)
        });
        
        const data = await response.json();
        
        if (response.ok) {
            displayResponse(responseId, data);
            // Clear form
            document.getElementById('postSku').value = '';
            document.getElementById('postName').value = '';
            document.getElementById('postPrice').value = '';
            document.getElementById('postDescription').value = '';
            document.getElementById('postCategoryId').value = '';
            document.getElementById('postIsAvailable').value = 'true';
        } else {
            displayResponse(responseId, data, true);
        }
    } catch (error) {
        displayResponse(responseId, { 
            error: error.message,
            message: 'Failed to connect to API'
        }, true);
    }
}

// GET product by ID
async function getProductById() {
    const responseId = 'getByIdResponse';
    showLoading(responseId);
    
    const id = document.getElementById('getById').value;
    
    if (!id) {
        displayResponse(responseId, { 
            error: 'Validation Error',
            message: 'Product ID is required'
        }, true);
        return;
    }
    
    try {
        const response = await fetch(`${getBaseUrl()}/api/Products/${id}`);
        const data = await response.json();
        
        if (response.ok) {
            displayResponse(responseId, data);
        } else {
            displayResponse(responseId, data, true);
        }
    } catch (error) {
        displayResponse(responseId, { 
            error: error.message,
            message: 'Failed to connect to API'
        }, true);
    }
}

// PUT update product
async function updateProduct() {
    const responseId = 'putResponse';
    showLoading(responseId);
    
    const id = document.getElementById('putId').value;
    const sku = document.getElementById('putSku').value;
    const name = document.getElementById('putName').value;
    const price = document.getElementById('putPrice').value;
    const description = document.getElementById('putDescription').value;
    const categoryId = document.getElementById('putCategoryId').value;
    const isAvailable = document.getElementById('putIsAvailable').value === 'true';
    
    if (!id || !sku || !name || !price || !categoryId) {
        displayResponse(responseId, { 
            error: 'Validation Error',
            message: 'ID, SKU, Name, Price, and Category ID are required fields'
        }, true);
        return;
    }
    
    const productData = {
        id: parseInt(id),
        sku: sku,
        name: name,
        price: parseFloat(price),
        description: description,
        categoryId: parseInt(categoryId),
        isAvailable: isAvailable
    };
    
    try {
        const response = await fetch(`${getBaseUrl()}/api/Products/${id}`, {
            method: 'PUT',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify(productData)
        });
        
        if (response.ok) {
            // PUT returns NoContent (204), so handle it differently
            if (response.status === 204) {
                displayResponse(responseId, { 
                    success: true,
                    message: 'Product updated successfully'
                });
            } else {
                const data = await response.json();
                displayResponse(responseId, data);
            }
        } else {
            const data = await response.json();
            displayResponse(responseId, data, true);
        }
    } catch (error) {
        displayResponse(responseId, { 
            error: error.message,
            message: 'Failed to connect to API'
        }, true);
    }
}

// DELETE product
async function deleteProduct() {
    const responseId = 'deleteResponse';
    const id = document.getElementById('deleteId').value;
    
    if (!id) {
        displayResponse(responseId, { 
            error: 'Validation Error',
            message: 'Product ID is required'
        }, true);
        return;
    }
    
    const confirmed = confirm(`Are you sure you want to delete product with ID: ${id}?`);
    
    if (!confirmed) {
        return;
    }
    
    showLoading(responseId);
    
    try {
        const response = await fetch(`${getBaseUrl()}/api/Products/${id}`, {
            method: 'DELETE'
        });
        
        const data = await response.json();
        
        if (response.ok) {
            displayResponse(responseId, data);
            document.getElementById('deleteId').value = '';
        } else {
            displayResponse(responseId, data, true);
        }
    } catch (error) {
        displayResponse(responseId, { 
            error: error.message,
            message: 'Failed to connect to API'
        }, true);
    }
}

// POST delete product
async function postDeleteProduct() {
    const responseId = 'postDeleteResponse';
    const id = document.getElementById('postDeleteId').value;
    
    if (!id) {
        displayResponse(responseId, { 
            error: 'Validation Error',
            message: 'Product ID is required'
        }, true);
        return;
    }
    
    const confirmed = confirm(`Are you sure you want to delete product with ID: ${id}?`);
    
    if (!confirmed) {
        return;
    }
    
    showLoading(responseId);
    
    try {
        const response = await fetch(`${getBaseUrl()}/api/Products/Delete`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify({ id: id })
        });
        
        const data = await response.json();
        
        if (response.ok) {
            displayResponse(responseId, data);
            document.getElementById('postDeleteId').value = '';
        } else {
            displayResponse(responseId, data, true);
        }
    } catch (error) {
        displayResponse(responseId, { 
            error: error.message,
            message: 'Failed to connect to API'
        }, true);
    }
}