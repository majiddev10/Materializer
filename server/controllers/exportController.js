import { rm, writeFile } from "node:fs/promises";
import { existsSync, rmSync, unlinkSync, mkdirSync, createWriteStream, rmdirSync } from "node:fs";
import archiver from "archiver";
import {
    getpackageJson,
    getSchemaModel,
    getDbConnection,
    getAuthMid,
    getIndexFile,
    getController,
    getRouter,
    getEnvFile,
} from "../middleware/export.js";
import CollectionModel from "../model/Collection.model.js";
import path from "node:path";
import ApisModel from "../model/Apis.model.js";
import ProjectModel from "../model/Project.model.js";

export async function exportProject(req, res) {
    const { userId, username } = req.user;
    const { project } = req.params;
    const directoryName = path.join("server", "public", "users", username);
    const zipFileLocation = path.join("server", "public", "users", "downloads", userId + username );

    if (existsSync(directoryName)) {
        rmSync(directoryName, { recursive: true, force: true });
    }
    if (existsSync(zipFileLocation)) {
        rmSync(zipFileLocation, { recursive: true, force: true });
    }

    mkdirSync(directoryName ,{ recursive: true });
    mkdirSync(zipFileLocation ,{ recursive: true });

    let packageJsonFile = getpackageJson(project);

    let packageFile = writeFile(path.join(directoryName, "package.json"), packageJsonFile);

    checkAndCreeatePath(path.join(directoryName, "database"));
    checkAndCreeatePath(path.join(directoryName, "controllers"));
    checkAndCreeatePath(path.join(directoryName, "router"));
    checkAndCreeatePath(path.join(directoryName, "middleware"));
    checkAndCreeatePath(path.join(directoryName, "model"));

    let connFile = getDbConnection();
    let dbConnFile = writeFile(path.join(directoryName, "database", "conn.js"), connFile);

    let authMiddleware = getAuthMid();
    let authMiddlewareFile = writeFile(
        path.join(directoryName, "middleware", "auth.js"),
        authMiddleware
    );

    let  projectDoc = await ProjectModel.findOne({ username, name : project });

    let envFileContent = '';
    if (projectDoc){
        envFileContent = getEnvFile(projectDoc.configs);
    }

    let envFilePromise = writeFile(
        path.join(directoryName, ".env"),
        envFileContent
    );

    let modelPromises = [];
    let routePromices = [];
    let controllerPromices = [];
    let indexFilePromise = [];

    let collections = await CollectionModel.find({ username, project });
    if (collections) {
        await Promise.all(
            collections.map(async (collection) => {
                let collectionModelSchema = getSchemaModel(collection);

                let modelFile = writeFile(
                    path.join(directoryName, "model", collection.collectionName + ".model.js"),
                    collectionModelSchema
                );
                modelPromises.push(modelFile);

                let apiIds = [];

                await collection.apis.map((api) => apiIds.push(api.apiId));

                let apis = await ApisModel.find({ _id: { $in: apiIds } });

                if (apis) {
                    let controllersFile = getController(collection.collectionName, apis);
                    let routerFile = getRouter(collection.collectionName, apis);

                    let ControllerFile = writeFile(
                        path.join(
                            directoryName,
                            "controllers",
                            collection.collectionName + "Controller.js"
                        ),
                        controllersFile
                    );
                    controllerPromices.push(ControllerFile);

                    let routeFile = writeFile(
                        path.join(directoryName, "router", collection.collectionName + "Router.js"),
                        routerFile
                    );
                    routePromices.push(routeFile);
                }
            })
        );
        let indexFile = getIndexFile(collections);
        let indexFileRes = writeFile(path.join(directoryName, "index.js"), indexFile);
        indexFilePromise.push(indexFileRes);
    }

    Promise.all([
        packageFile,
        dbConnFile,
        authMiddlewareFile,
        envFilePromise,
        ...modelPromises,
        ...routePromices,
        ...controllerPromices,
        ...indexFilePromise,
    ]).then(() => {
        createZip(project, directoryName, zipFileLocation)
            .then(() => {
                res.setHeader("Content-Type", "blob");
                res.setHeader("Content-Disposition", `attachment; filename=${project}.zip`);

                res.download(path.join(zipFileLocation, `${project}.zip`), (err) => {
                    if (err) {
                        console.error(err);
                        res.status(504).send({ err });
                    } else {
                        rmSync(directoryName, { recursive: true, force: true});
                        rm(zipFileLocation, { recursive: true, force: true });
                    }
                });
            })
            .catch((error) => res.status(504).send({ error }));
    });
}

function checkAndCreeatePath(path) {
    if (!existsSync(path)) {
        mkdirSync(path ,{ recursive: true });
    }
}

function createZip(project, directoryName, zipFileLocation) {
    return new Promise((resolve, reject) => {
        const archive = archiver("zip", { zlib: { level: 9 } });
        const output = createWriteStream(`${zipFileLocation}/${project}.zip`);

        archive.pipe(output);
        archive.directory(directoryName, false);
        archive.finalize();

        output.on("close", () => {
            console.log(`File ${project}.zip has been created`);
            resolve();
        });

        output.on("end", () => {
            reject(new Error("ZIP creation failed"));
        });

        archive.on("error", (error) => {
            reject(error);
        });
    });
}
