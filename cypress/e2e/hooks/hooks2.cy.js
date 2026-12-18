describe('Mocha Hooks Example', () => {
  before(() => {
    cy.log('Run once before all tests')
  })

  after(() => {
    cy.log('Run once after all tests')
  })

  beforeEach(() => {
    cy.log('Run before each test')
  })

  afterEach(() => {
    cy.log('Run after each test')
  })

  it.skip('Test 1', () => {
    cy.log('Executing Test 1')
  })

  it('Test 2', () => {
    cy.log('Executing Test 2')
  })
})