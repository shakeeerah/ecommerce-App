import{faker} from '@faker-js/faker'
import { Faker, en } from '@faker-js/faker';
const fakeGen = new Faker({ locale: [en] });
const randomName = fakeGen.person.firstName()
const randomLastName = fakeGen.person.lastName()
const randoNum = Math.floor(Math.random()*99)
const finalEmail = fakeGen.internet.email({
    firstName: 'meezlape+', 
    lastName: randoNum, 
    provider: 'gmail.com' });


let elements    
let data
const password = Cypress.env('PASSWORD')
before(()=> {
    cy.fixture('selectors').then((attr) => {
        elements = attr.userElement
        data = attr.userData 
    })
    
})
   
Cypress.Commands.add('ClickAnElement', (element) => {
    cy.get(element).should('be.visible').and('exist').click()

})
Cypress.Commands.add('typeAtext', (textField, text) => {
    cy.get(textField).should('be.visible').fill(text)


})

Cypress.Commands.add('registerUser', () => {
    cy.clickAnElement(elements.register)
    cy.clickAnElement(elements.gender)
    cy.typeAtext(elements.firstName, randomName)
    cy.typeAtext(elements.lastName, randomLastName)
    cy.typeAtext(elements.email, finalEmail)
    cy.typeAtext(elements.password, password)
    cy.typeAtext(elements.confirmPassword, password)
    cy.clickAnElement(elements.registerButton)
})