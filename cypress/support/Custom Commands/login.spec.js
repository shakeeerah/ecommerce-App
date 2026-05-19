import{faker} from '@faker-js/faker'
import { Faker, en } from '@faker-js/faker';
const fakeGen = new Faker({ locale: [en] });
const randomName = fakeGen.person.firstName()
const randomLastName = fakeGen.person.lastName()
const randoNum = Math.floor(Math.random() * 999)
const finalEmail = `meezlape+${randoNum}@gmail.com`

let elements    
let data

before(()=> {
    cy.fixture('selector').then((attr) => {
        elements = attr.userElement
        data = attr.userData 
    })
    
})
   
Cypress.Commands.add('clickAnElement', (element) => {
    cy.get(element).should('be.visible').and('exist').click()

})
Cypress.Commands.add('typeAtext', (textField, text) => {
    cy.get(textField).should('be.visible').fill(text)


})

Cypress.Commands.add('registerUser', () => {
    cy.env(['PASSWORD']).then(({ PASSWORD }) => {
      cy.clickAnElement(elements.Register)
      cy.clickAnElement(elements.gender)
      cy.typeAtext(elements.firstNameField, randomName)
      cy.typeAtext(elements.lastNameField, randomLastName)
      cy.typeAtext(elements.emailField, finalEmail)
      cy.typeAtext(elements.passwordField, PASSWORD)
      cy.typeAtext(elements.confirmPasswordField, PASSWORD)
      cy.clickAnElement(elements.registerButton)
      cy.get(elements.otpField).should('be.visible').and('contain', data.otpMessage)
    })
})