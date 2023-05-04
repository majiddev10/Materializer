import { writeFile } from "node:fs/promises";
import { existsSync, rmSync, unlinkSync, mkdirSync, createWriteStream } from "node:fs";
import archiver from "archiver";
import {
    getpackageJson,
    getSchemaModel,
    getDbConnection,
    getAuthMid,
    getIndexFile,
    getController,
    getRouter,
} from "../middleware/export.js";
import CollectionModel from "../model/Collection.model.js";
import path from "node:path";
import ApisModel from "../model/Apis.model.js";
export async function exportProject(req, res) {
    const { username } = req.user;
    const { project } = req.params;
    const directoryName = username;

    const archive = archiver("zip", { zlib: { level: 9 } });
    const output = createWriteStream(`${project}.zip`);

    if (existsSync(directoryName)) {
        rmSync(directoryName, { recursive: true });
    }

    mkdirSync(directoryName);

    let packageJsonFile = getpackageJson(project);

    let packageFile = writeFile(path.join(directoryName, "package.json"), packageJsonFile);
    packageFile
        .then(() => console.log("Package.json file created."))
        .catch((error) => console.log(error));

    checkAndCreeatePath(path.join(directoryName, "database"));
    checkAndCreeatePath(path.join(directoryName, "controllers"));
    checkAndCreeatePath(path.join(directoryName, "router"));
    checkAndCreeatePath(path.join(directoryName, "middleware"));
    checkAndCreeatePath(path.join(directoryName, "model"));

    let connFile = getDbConnection();
    let dbConnFile = writeFile(path.join(directoryName, "database", "conn.js"), connFile);
    dbConnFile
        .then(() => console.log("database/conn.js file created."))
        .catch((error) => console.log(error));

    let authMiddleware = getAuthMid();
    let authMiddlewareFile = writeFile(
        path.join(directoryName, "middleware", "auth.js"),
        authMiddleware
    );
    authMiddlewareFile
        .then(() => console.log("middleware/Auth.js file created."))
        .catch((error) => console.log(error));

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
        ...modelPromises,
        ...routePromices,
        ...controllerPromices,
        ...indexFilePromise,
    ]).then((data) => {
        console.log(data);

        archive.pipe(output);
        archive.directory(path.join(`${username}`), false);
        archive.finalize();

        res.setHeader("Content-Type", "application/zip");
        res.setHeader("Content-Disposition", `attachment; filename=${project}.zip`);
        // res.setHeader("maxHeaderSize", "448631357");

        output.on("close", () => {
            console.log(`File ${project}.zip has been created`);
            output.close(); // Close the output stream
        });

        output.on("finish", () => {
            res.download(path.join(`${project}.zip`), (err) => {
                if (err) {
                    console.error(err);
                } else {
                    unlinkSync(`${project}.zip`);
                }
            });
        });
    });
}

function checkAndCreeatePath(path) {
    if (!existsSync(path)) {
        mkdirSync(path);
    }
}
