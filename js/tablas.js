function mostrarTablas(){
    document.getElementById("contenido").innerHTML = `
        <h2>Tabla de Datos</h2>

        <table>
            <tr>
                <th>BRASIL</th>
                <th>RIO DE JANEIRO</th>
                <th>Destino recurrido y recomendado.</th>
            </tr>
            <tr>
                <td>PERU</td>
                <td>LIMA</td>
                <td>Destino igualmente recomendado.</td>
            </tr>
            <tr>
                <td>CHILE</td>
                <td>SANTIAGO DE CHILE</td>
                <td>8 de 10 persona recomiendan este destino</td>
            </tr>
        </table>
    `;
}

function mostrarCSS(){
    document.getElementById("contenido").innerHTML = `
        <h2>Ejemplo CSS</h2>

        <div style="display:flex;gap:10px;">
            <div style="width:80px;height:80px;background:red;"><img src="img/descarga.jpg" alt=""></div>
        </div>
    `;
}

function mostrarFormulario(){
    document.getElementById("contenido").innerHTML = `
        <h2>Formulario</h2>

        <input type="text" id="nombre" placeholder="Nombre"><br>
        <input type="email" id="correo" placeholder="Correo"><br>

        <button onclick="saludar()">Enviar</button>

        <p id="resultado"></p>
    `;
}

function saludar(){
    let nombre = document.getElementById("nombre").value;
    document.getElementById("resultado").innerHTML =
        "Hola " + nombre + ", datos enviados.";
}