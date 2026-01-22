var siteName = document.getElementById('site-name');
var siteUrl = document.getElementById('site-url');
var webSites = [];


if(sessionStorage.getItem('websites') != null){
    webSites = JSON.parse(sessionStorage.getItem('websites'));
    displayWebsites();
}
else{
    webSites = [];
}


function isValidName(name) {
    if ( name.length < 3 ) {
        return false;
    }

    else {
        return true;
    }    
}


function isValidUrl(url) {
    try {
        new URL(url);
        return url.startsWith('http://') || url.startsWith('https://');
    } catch (error) {
        return false;
    }
}

function validateInput(input, isValid) {
    if (isValid) {
        input.classList.remove('invalid-input');
        input.classList.add('valid-input');
    } else {
        input.classList.remove('valid-input');
        input.classList.add('invalid-input');
    }
}

function addWebsite(){
    var wedsite = {
        name: siteName.value,
        url: siteUrl.value
    }

    // Validate name and URL inputs
    validateInput(siteName, isValidName(wedsite.name));
    validateInput(siteUrl, isValidUrl(wedsite.url));

    if(!wedsite.name || !wedsite.url) {
        bookmarkRules();
        return;
    }

    if(!isValidName(wedsite.name)) {
        bookmarkRules();
        return;
    }
    

    if(!isValidUrl(wedsite.url)) {
        bookmarkRules();
        return;
    }

    for(var i = 0; i < webSites.length; i++){
        if(webSites[i].name.toLowerCase() == wedsite.name.toLowerCase()){
            alert('This website is already added');
            return;
        }
    }

    webSites.push(wedsite);
    sessionStorage.setItem('websites', JSON.stringify(webSites));
    displayWebsites();
    clearForm();

    
}


function clearForm(){
    siteName.value = null;
    siteUrl.value = null;
    siteName.classList.remove('valid-input', 'invalid-input');
    siteUrl.classList.remove('valid-input', 'invalid-input');
}


function displayWebsites(){
    var container = ``;
    for(var i = 0; i < webSites.length; i++){

        container += `<tr class="align-middle">
            <td>${i+1}</td>
            <td>${webSites[i].name}</td>
            <td><button class="btn btn-warning"><a class="text-decoration-none text-white" href="${webSites[i].url}" target="_blank">Visit</a></button></td>
            <td><button class="btn btn-danger" onclick="deleteBookmark(${i})">Delete</button></td>
            </tr>` 

    }

    document.getElementsByTagName('tbody')[0].innerHTML = container;
}


function deleteBookmark(index){
    webSites.splice(index,1)
    sessionStorage.setItem('websites', JSON.stringify(webSites));
    displayWebsites();
}


function bookmarkRules() {
    Swal.fire({
        icon: "error",
        title: "Oops...",
        html: `<b>Site Name or Url is not valid</b>
            <br> <br>
            Site name must contain at least 3 characters<br>
            Site URL must be a valid one<br>`,
    });
}

function validateName(input) {
    validateInput(input, isValidName(input.value));
}

function validateUrl(input) {
    validateInput(input, isValidUrl(input.value));
}