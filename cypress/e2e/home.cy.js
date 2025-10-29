//<reference types="cypress" />
describe('Testes da Agenda de Contatos EBAC', () => {
  const url = 'https://ebac-agenda-contatos-tan.vercel.app/'

  beforeEach(() => {
    cy.visit(url)
    cy.wait(2000)
  })

  it('Deve adicionar um novo contato', () => {
    cy.get('input[placeholder="Nome"]').type('Jervasio Ruan')
    cy.get('input[placeholder="E-mail"]').type('jervasio@gmail.com')
    cy.get('input[placeholder="Telefone"]').type('48999999999')
    cy.wait(700)
    cy.get('button.adicionar').should('be.visible').click()
    cy.wait(2000)
    cy.contains('.contato li', 'Jervasio Ruan', { timeout: 9000 }).should('exist')
  })

  it('Deve editar um contato existente', () => {
    cy.contains('.contato li', 'Jervasio Ruan', { timeout: 9000 })
      .parents('.contato')
      .find('button.edit')
      .click()

    cy.wait(900)
    cy.get('input[placeholder="Nome"]').clear().type('Jervasio Alterado')
    cy.wait(700)
    cy.get('button.alterar', { timeout: 9000 }).click()
    cy.contains('.contato li', 'Jervasio Alterado', { timeout: 9000 }).should('exist')
  })

  it('Deve excluir um contato', () => {
    cy.contains('.contato li', 'Jervasio Alterado')
      .parents('.contato')
      .find('button.delete')
      .click()

    cy.contains('.contato li', 'Jervasio Alterado').should('not.exist')
  })
})
