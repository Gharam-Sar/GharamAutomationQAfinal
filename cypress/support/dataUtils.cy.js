import {APIKey,APIToken} from "../support/constants.cy"
class dataUtils {

    createBoard = (boardName)=>{
        return cy.request("POST",`https://api.trello.com/1/boards/?name=${boardName}&key=${APIKey}&token=${APIToken}`)
    }
    deleteBoard = (boardId)=>{
        return cy.request("DELETE",`https://api.trello.com/1/boards/${boardId}?key=${APIKey}&token=${APIToken}`)
    }
    getBoardList = (boardId)=>{
        return cy.request("GET",`https://api.trello.com/1/boards/${boardId}/lists?&key=${APIKey}&token=${APIToken}`)
    }
    createCard = (listID,cardName)=>{
        return cy.request("POST",`https://api.trello.com/1/cards?idList=${listID}&name=${cardName}&key=${APIKey}&token=${APIToken}`)
    }
    createTemplate = (listID,cardName)=>{
        return cy.request("POST",`https://api.trello.com/1/cards?idList=${listID}&name=${cardName}&isTemplate=true&key=${APIKey}&token=${APIToken}`)
    }




}
export default dataUtils