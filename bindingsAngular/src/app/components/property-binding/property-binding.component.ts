import { Component } from '@angular/core';

@Component({
  selector: 'app-property-binding',
  imports: [],
  templateUrl: './property-binding.component.html',
  styleUrl: './property-binding.component.css'
})
export class PropertyBindingComponent {
  buttonTitle: string = "CLIQUE AQUI PARA DESABILITAR O INPUT"
  isDisable: boolean = false;
  typeInput: string = "text"
  placeholderInput: string = "habilitado..."

  disableInput(){
    this.isDisable = true;
    this.placeholderInput = "desabilitado..."
    this.buttonTitle = "INPUT DESABILITADO";
  }
  enableInput(){
    this.isDisable = false;
    this.placeholderInput = "habilitado..."
    this.buttonTitle = "INPUT HABILITADO";
  }

  linkImg = "https://i.pinimg.com/1200x/9f/50/da/9f50da75a1ab15a375658dc0d3a18227.jpg";
  linkMercedesSite = "https://www2.mercedes-benz.com.br/"
}
