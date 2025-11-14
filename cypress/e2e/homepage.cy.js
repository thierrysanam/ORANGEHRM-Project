describe("Homepage", () =>{

   beforeEach(() => {
        cy.visit("https://opensource-demo.orangehrmlive.com/")
        cy.login('Admin', 'admin123') //Custom command used here
        cy.get('.oxd-topbar-header-title').should('have.text', 'Dashboard')
    })

    it ("Verify Quick Launch widgets are clickable", () =>{

        cy.get('button[title="Assign Leave"]')
        .should('be.visible')
        .click({ force: true })

        cy.contains('.oxd-main-menu-item--name', 'Dashboard').click()

        cy.get('button[title="Leave List"]')
        .should('be.visible')
        .click({ force: true })

        cy.contains('.oxd-main-menu-item--name', 'Dashboard').click()

        cy.get('button[title="Timesheets"]')
        .should('be.visible')
        .click({ force: true })

        cy.contains('.oxd-main-menu-item--name', 'Dashboard').click()

        cy.get('button[title="Apply Leave"]')
        .should('be.visible')
        .click({ force: true })

        cy.contains('.oxd-main-menu-item--name', 'Dashboard').click()

        cy.get('button[title="My Leave"]')
        .should('be.visible')
        .click({ force: true })

        cy.contains('.oxd-main-menu-item--name', 'Dashboard').click()

        cy.get('button[title="My Timesheet"]')
        .should('be.visible')
        .click({ force: true })
    })

    it("Verify Time at Work widget shows correct logged-in user", () =>{
        cy.get('.oxd-icon.bi-stopwatch').eq(0).click()
        cy.contains('Punch In').should('be.visible')
    })

})