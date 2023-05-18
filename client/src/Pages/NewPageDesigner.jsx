import React, { useEffect, useState } from "react";
import { DragDropContext, Draggable, Droppable } from "@hello-pangea/dnd";
import { v4 as uuidv4 } from 'uuid';
import { headerTW } from "../TestCompoemnts/TestHeader";
import { TestHeroSection } from "../TestCompoemnts/TestHeroSection";
import { TestPriceSection } from "../TestCompoemnts/TestPriceSection";
import classes from '../assets/Tailwind/classes';
import { Autocomplete, Button, Chip, TextField } from '@mui/material';
import { renderToStaticMarkup } from 'react-dom/server'
import { useNavigate } from "react-router-dom";
import { CardGrid } from "../TestCompoemnts/TestGrid";
import { HeroSection2 } from "../TestCompoemnts/TestHeroSection2";

function NewPageDesigner() {

  const navigate = useNavigate();

  const itemsFromBackend = [
    { id: uuidv4(), content: (headerTW()) },
    { id: uuidv4(), content: (TestHeroSection()) },
    { id: uuidv4(), content: (TestPriceSection()) },
    { id: uuidv4(), content: (CardGrid()) },
    { id: uuidv4(), content: (HeroSection2()) },
    { id: uuidv4(), content: (<div>Just Div</div>) }
  ];

  const columnsFromBackend = {
    components: {
      name: "Components",
      items: itemsFromBackend
    },
    'designer': {
      name: "Designer",
      items: []
    },
    delete: {
      name: "Delete",
      items: []
    }
  };

  const onDragEnd = (result, columns, setColumns) => {
    if (!result.destination) return;
    const { source, destination } = result;

    if (source.droppableId !== destination.droppableId) {
      const sourceColumn = columns[source.droppableId];
      const destColumn = columns[destination.droppableId];
      const sourceItems = [...sourceColumn.items];
      const destItems = [...destColumn.items];
      // const [removed] = sourceItems.splice(source.index, 1);
      if (sourceColumn.name === 'Designer' && destColumn.name === "Delete") {
        sourceItems.splice(source.index, 1);
      } else {
        const removed = Object.assign({}, sourceItems[source.index]);
        console.log(removed);
        removed.id = uuidv4();
        destItems.splice(destination.index, 0, removed);
      }
      setColumns({
        ...columns,
        [source.droppableId]: {
          ...sourceColumn,
          items: sourceItems
        },
        [destination.droppableId]: {
          ...destColumn,
          items: destItems
        }
      });
    } else {
      const column = columns[source.droppableId];
      const copiedItems = [...column.items];
      const [removed] = copiedItems.splice(source.index, 1);
      copiedItems.splice(destination.index, 0, removed);
      setColumns({
        ...columns,
        [source.droppableId]: {
          ...column,
          items: copiedItems
        }
      });
    }
  };
  const [columns, setColumns] = useState(columnsFromBackend);
  const [selectedItem, setSelectedItem] = useState([]);
  const [ancherLink, setAncherLink] = useState(null);
  const [imageSource, setImageSource] = useState(null);

  // const initialHtml = null;
  const [editMode, setEditMode] = useState(false)

  // const [html, setHtml] = useState(initialHtml);

  useEffect(() => {
    setSelectedItem(selectedItem);
  }, [selectedItem, setSelectedItem]);

  function handleDelete(e, item) {
    const newSelectedItem = selectedItem.filter(selected => selected !== item);
    setSelectedItem(newSelectedItem);
    e.target.classList.remove(item);
  }


  const handleEdit = (event) => {
    if (!editMode) return;

    const element = document.querySelector('[materializer-hl-focus="highlight-border-focus"]');
    element?.removeAttribute('materializer-hl-focus');

    const divElement = event.currentTarget;
    divElement.contentEditable = true;
    divElement.focus();

    const elementBlock = event.target;

    if (elementBlock?.nodeName === 'A') {
      setAncherLink(elementBlock.getAttribute('href'));
    } else {
      setAncherLink(null);
    }

    if (elementBlock?.nodeName === 'IMG') {
      setImageSource(elementBlock.getAttribute('src'));
    } else {
      setImageSource(null);
    }
    event.target.setAttribute("materializer-hl-focus", 'highlight-border-focus');

    const classList = Array.from(elementBlock.classList);
    setSelectedItem(classList)
  };

  const handleSave = () => {
    const element = document.querySelector('[materializer-hl-focus="highlight-border-focus"]');
    element?.removeAttribute('materializer-hl-focus');
    const editableElements = document.querySelectorAll('.editable');
    editableElements.forEach((element) => {
      element.contentEditable = false;
    });

    // const updatedHtml = document.getElementById('editableContent').innerHTML;
    // setHtml(updatedHtml);
  };

  const handleLog = () => {
    columns.designer.items.map((data) => {
      console.log(renderToStaticMarkup(data.content));
      return data.content;
    })
  };

  return (
    <>
      <div className="page-header-block">
        <h3 className="page-heading">
          New Pages
        </h3>
        <div>
          <Button variant="contained" onClick={handleSave}
            style={{
              borderRadius: 0,
              backgroundColor: "#1f2937"
            }}
          >
            Save and Continue
          </Button>
          <Button variant="contained" onClick={() => navigate("/frontend/pages")}
            style={{
              borderRadius: 0,
              marginLeft: 5,
              backgroundColor: "#1f2937"
            }}
          >
            Save and Exist
          </Button>

        </div>
      </div>
      <div style={{ display: "flex", justifyContent: "center", height: "100%" }}>
        <DragDropContext
          onDragEnd={result => onDragEnd(result, columns, setColumns)}
        >
          {Object.entries(columns).map(([columnId, column], index) => {
            return (
              <div
                style={{
                  display: "flex",
                  flexDirection: "column",
                  alignItems: "center"
                }}
                key={columnId}
              >
                <h2>{column.name}</h2>
                <div style={{ margin: 8 }}>
                  <Droppable isDropDisabled={column.name === 'Components' ? true : false} droppableId={columnId} key={columnId}>
                    {(provided, snapshot) => {
                      return (
                        <div
                          {...provided.droppableProps}
                          ref={provided.innerRef}
                          // className={column.name === 'Components' ? 'w-[250]' : 'w-full'}
                          style={{
                            background: snapshot.isDraggingOver
                              ? "lightblue"
                              : "lightgrey",
                            padding: 4,
                            width: column.name === 'Components' ? 230 : column.name === 'Delete' ? 40 : 920,
                            minHeight: 700
                          }}
                        >
                          {column.items.map((item, index) => {
                            return (
                              <Draggable
                                key={item.id}
                                draggableId={item.id}
                                index={index}
                              >
                                {(provided, snapshot) => {
                                  return (
                                    <div
                                      ref={provided.innerRef}
                                      {...provided.draggableProps}
                                      {...provided.dragHandleProps}
                                      style={{
                                        userSelect: "none",
                                        padding: column.name === 'Components' ? 3 : 0,
                                        margin: column.name === 'Components' ? "0 0 8px 0" : 0,
                                        minHeight: "30px",
                                        backgroundColor: snapshot.isDragging
                                          ? "#263B4A"
                                          : "#456C86",
                                        color: "white",
                                        ...provided.draggableProps.style
                                      }}
                                    >
                                      <div className={column.name === 'Components' ? "dropable-preview" : ""} >
                                        <div className="dropable-desiner"
                                          id="editableContent"
                                          contentEditable={column.name === 'Designer' && editMode ? 'true' : 'false'}
                                          suppressContentEditableWarning={true}
                                          onClick={column.name === 'Designer' ? handleEdit : () => { }}
                                        >{item.content} </div>
                                      </div>
                                    </div>
                                  );
                                }}
                              </Draggable>
                            );
                          })}
                          {provided.placeholder}
                        </div>
                      );
                    }}
                  </Droppable>
                </div>
              </div>
            );
          })}
        </DragDropContext>
        <div className="m-3">
          <Button variant="contained" onClick={() => {
            // const element = document.getElementById('highlight-border-focus');
            const element = document.querySelector('[materializer-hl-focus="highlight-border-focus"]');
            element?.removeAttribute('materializer-hl-focus');
            setEditMode(!editMode)
          }
          }
            style={{
              borderRadius: 0,
              marginTop: 25,
              marginBottom: 5,
              backgroundColor: editMode ? '#2ECC71' : "#1f2937"
            }}
          >
            {editMode ? "Stop Edit Mode" : "Start Edit Mode"}
          </Button>
          <Autocomplete
            className="my-5"
            multiple
            freeSolo
            options={classes}
            value={selectedItem}
            onChange={(event, newValue) => {
              setSelectedItem(newValue);

              let e = document.querySelector('[materializer-hl-focus="highlight-border-focus"]');;
              e.classList = '';
              newValue.forEach(className => {
                e.classList.add(className);
              });
              // setHtml(document.getElementById('editableContent').innerHTML)
            }}
            renderTags={(value, getTagProps) =>
              value.map((option, index) => (
                <Chip
                  key={index}
                  variant="outlined"
                  label={option}
                  onDelete={(e) => handleDelete(e, option)}
                  className={classes.chip}
                  {...getTagProps({ index })}
                />
              ))
            }
            renderInput={params => (
              <TextField
                {...params}
                label="Classes"
                sx={{ width: 200 }}
                variant="outlined"
                placeholder="Enter classes"
              />
            )}
          />

          {imageSource !== null ? <TextField
            className="my-5"
            label="Image Source {src}"
            id="img_src"
            value={imageSource}
            type="text"
            onChange={(e) => {
              setImageSource(e.target.value)
              let event = document.querySelector('[materializer-hl-focus="highlight-border-focus"]');
              event.setAttribute('src', e.target.value)
            }}
          /> : null}
          {ancherLink !== null ? <TextField
            className="my-5"
            label="Ancher Link (href)"
            id="link_href"
            value={ancherLink}
            type="text"
            onChange={(e) => {
              setAncherLink(e.target.value)
              let event = document.querySelector('[materializer-hl-focus="highlight-border-focus"]');
              event.setAttribute('href', e.target.value)
            }}
          /> : null}
          <Button variant="contained" onClick={handleLog}
            style={{
              borderRadius: 0,
              marginTop: 10,
              marginBottom: 10,
              backgroundColor: "#1f2937"
            }}
          >
            Log Page Html
          </Button>
        </div>
      </div>
    </>
  );
}

export default NewPageDesigner;
