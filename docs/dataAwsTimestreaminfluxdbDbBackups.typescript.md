# `dataAwsTimestreaminfluxdbDbBackups` Submodule <a name="`dataAwsTimestreaminfluxdbDbBackups` Submodule" id="@cdktn/provider-aws.dataAwsTimestreaminfluxdbDbBackups"></a>

## Constructs <a name="Constructs" id="Constructs"></a>

### DataAwsTimestreaminfluxdbDbBackups <a name="DataAwsTimestreaminfluxdbDbBackups" id="@cdktn/provider-aws.dataAwsTimestreaminfluxdbDbBackups.DataAwsTimestreaminfluxdbDbBackups"></a>

- *Implements:* constructs.IConstruct, constructs.IDependable, cdktn.ITerraformResource, cdktn.ITerraformDependable, cdktn.ITerraformAddressable, cdktn.IInterpolatingParent

Represents a {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/data-sources/timestreaminfluxdb_db_backups | aws_timestreaminfluxdb_db_backups}.

#### Initializers <a name="Initializers" id="@cdktn/provider-aws.dataAwsTimestreaminfluxdbDbBackups.DataAwsTimestreaminfluxdbDbBackups.Initializer"></a>

```typescript
import { dataAwsTimestreaminfluxdbDbBackups } from '@cdktn/provider-aws'

new dataAwsTimestreaminfluxdbDbBackups.DataAwsTimestreaminfluxdbDbBackups(scope: Construct, id: string, config?: DataAwsTimestreaminfluxdbDbBackupsConfig)
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-aws.dataAwsTimestreaminfluxdbDbBackups.DataAwsTimestreaminfluxdbDbBackups.Initializer.parameter.scope">scope</a></code> | <code>constructs.Construct</code> | The scope in which to define this construct. |
| <code><a href="#@cdktn/provider-aws.dataAwsTimestreaminfluxdbDbBackups.DataAwsTimestreaminfluxdbDbBackups.Initializer.parameter.id">id</a></code> | <code>string</code> | The scoped construct ID. |
| <code><a href="#@cdktn/provider-aws.dataAwsTimestreaminfluxdbDbBackups.DataAwsTimestreaminfluxdbDbBackups.Initializer.parameter.config">config</a></code> | <code><a href="#@cdktn/provider-aws.dataAwsTimestreaminfluxdbDbBackups.DataAwsTimestreaminfluxdbDbBackupsConfig">DataAwsTimestreaminfluxdbDbBackupsConfig</a></code> | *No description.* |

---

##### `scope`<sup>Required</sup> <a name="scope" id="@cdktn/provider-aws.dataAwsTimestreaminfluxdbDbBackups.DataAwsTimestreaminfluxdbDbBackups.Initializer.parameter.scope"></a>

- *Type:* constructs.Construct

The scope in which to define this construct.

---

##### `id`<sup>Required</sup> <a name="id" id="@cdktn/provider-aws.dataAwsTimestreaminfluxdbDbBackups.DataAwsTimestreaminfluxdbDbBackups.Initializer.parameter.id"></a>

- *Type:* string

The scoped construct ID.

Must be unique amongst siblings in the same scope

---

##### `config`<sup>Optional</sup> <a name="config" id="@cdktn/provider-aws.dataAwsTimestreaminfluxdbDbBackups.DataAwsTimestreaminfluxdbDbBackups.Initializer.parameter.config"></a>

- *Type:* <a href="#@cdktn/provider-aws.dataAwsTimestreaminfluxdbDbBackups.DataAwsTimestreaminfluxdbDbBackupsConfig">DataAwsTimestreaminfluxdbDbBackupsConfig</a>

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-aws.dataAwsTimestreaminfluxdbDbBackups.DataAwsTimestreaminfluxdbDbBackups.toString">toString</a></code> | Returns a string representation of this construct. |
| <code><a href="#@cdktn/provider-aws.dataAwsTimestreaminfluxdbDbBackups.DataAwsTimestreaminfluxdbDbBackups.with">with</a></code> | Applies one or more mixins to this construct. |
| <code><a href="#@cdktn/provider-aws.dataAwsTimestreaminfluxdbDbBackups.DataAwsTimestreaminfluxdbDbBackups.addOverride">addOverride</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.dataAwsTimestreaminfluxdbDbBackups.DataAwsTimestreaminfluxdbDbBackups.overrideLogicalId">overrideLogicalId</a></code> | Overrides the auto-generated logical ID with a specific ID. |
| <code><a href="#@cdktn/provider-aws.dataAwsTimestreaminfluxdbDbBackups.DataAwsTimestreaminfluxdbDbBackups.resetOverrideLogicalId">resetOverrideLogicalId</a></code> | Resets a previously passed logical Id to use the auto-generated logical id again. |
| <code><a href="#@cdktn/provider-aws.dataAwsTimestreaminfluxdbDbBackups.DataAwsTimestreaminfluxdbDbBackups.toHclTerraform">toHclTerraform</a></code> | Adds this resource to the terraform JSON output. |
| <code><a href="#@cdktn/provider-aws.dataAwsTimestreaminfluxdbDbBackups.DataAwsTimestreaminfluxdbDbBackups.toMetadata">toMetadata</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.dataAwsTimestreaminfluxdbDbBackups.DataAwsTimestreaminfluxdbDbBackups.toTerraform">toTerraform</a></code> | Adds this resource to the terraform JSON output. |
| <code><a href="#@cdktn/provider-aws.dataAwsTimestreaminfluxdbDbBackups.DataAwsTimestreaminfluxdbDbBackups.addDependsOn">addDependsOn</a></code> | Adds a dependency on another element, rendered in `depends_on` after the existing entries of `dependsOn`. |
| <code><a href="#@cdktn/provider-aws.dataAwsTimestreaminfluxdbDbBackups.DataAwsTimestreaminfluxdbDbBackups.getAnyMapAttribute">getAnyMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.dataAwsTimestreaminfluxdbDbBackups.DataAwsTimestreaminfluxdbDbBackups.getBooleanAttribute">getBooleanAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.dataAwsTimestreaminfluxdbDbBackups.DataAwsTimestreaminfluxdbDbBackups.getBooleanMapAttribute">getBooleanMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.dataAwsTimestreaminfluxdbDbBackups.DataAwsTimestreaminfluxdbDbBackups.getListAttribute">getListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.dataAwsTimestreaminfluxdbDbBackups.DataAwsTimestreaminfluxdbDbBackups.getNumberAttribute">getNumberAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.dataAwsTimestreaminfluxdbDbBackups.DataAwsTimestreaminfluxdbDbBackups.getNumberListAttribute">getNumberListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.dataAwsTimestreaminfluxdbDbBackups.DataAwsTimestreaminfluxdbDbBackups.getNumberMapAttribute">getNumberMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.dataAwsTimestreaminfluxdbDbBackups.DataAwsTimestreaminfluxdbDbBackups.getStringAttribute">getStringAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.dataAwsTimestreaminfluxdbDbBackups.DataAwsTimestreaminfluxdbDbBackups.getStringMapAttribute">getStringMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.dataAwsTimestreaminfluxdbDbBackups.DataAwsTimestreaminfluxdbDbBackups.instanceFqn">instanceFqn</a></code> | Address of one instance of this data source when it was created with `forEach` or `count`, usable wherever an `fqn` is, e.g. to reach an attribute of that instance with `Fn.lookupNested(res.instanceFqn("key"), ["attr"])`, which renders `data.type.id["key"].attr`. `Fn.lookupNested(res.fqn, ["key", "attr"])` would render `data.type.id.key.attr`, which Terraform rejects for `for_each`. |
| <code><a href="#@cdktn/provider-aws.dataAwsTimestreaminfluxdbDbBackups.DataAwsTimestreaminfluxdbDbBackups.interpolationForAttribute">interpolationForAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.dataAwsTimestreaminfluxdbDbBackups.DataAwsTimestreaminfluxdbDbBackups.resetDbResourceId">resetDbResourceId</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.dataAwsTimestreaminfluxdbDbBackups.DataAwsTimestreaminfluxdbDbBackups.resetRegion">resetRegion</a></code> | *No description.* |

---

##### `toString` <a name="toString" id="@cdktn/provider-aws.dataAwsTimestreaminfluxdbDbBackups.DataAwsTimestreaminfluxdbDbBackups.toString"></a>

```typescript
public toString(): string
```

Returns a string representation of this construct.

##### `with` <a name="with" id="@cdktn/provider-aws.dataAwsTimestreaminfluxdbDbBackups.DataAwsTimestreaminfluxdbDbBackups.with"></a>

```typescript
public with(mixins: ...IMixin[]): IConstruct
```

Applies one or more mixins to this construct.

Mixins are applied in order. The list of constructs is captured at the
start of the call, so constructs added by a mixin will not be visited.
Use multiple `with()` calls if subsequent mixins should apply to added
constructs.

###### `mixins`<sup>Required</sup> <a name="mixins" id="@cdktn/provider-aws.dataAwsTimestreaminfluxdbDbBackups.DataAwsTimestreaminfluxdbDbBackups.with.parameter.mixins"></a>

- *Type:* ...constructs.IMixin[]

The mixins to apply.

---

##### `addOverride` <a name="addOverride" id="@cdktn/provider-aws.dataAwsTimestreaminfluxdbDbBackups.DataAwsTimestreaminfluxdbDbBackups.addOverride"></a>

```typescript
public addOverride(path: string, value: any): void
```

###### `path`<sup>Required</sup> <a name="path" id="@cdktn/provider-aws.dataAwsTimestreaminfluxdbDbBackups.DataAwsTimestreaminfluxdbDbBackups.addOverride.parameter.path"></a>

- *Type:* string

---

###### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-aws.dataAwsTimestreaminfluxdbDbBackups.DataAwsTimestreaminfluxdbDbBackups.addOverride.parameter.value"></a>

- *Type:* any

---

##### `overrideLogicalId` <a name="overrideLogicalId" id="@cdktn/provider-aws.dataAwsTimestreaminfluxdbDbBackups.DataAwsTimestreaminfluxdbDbBackups.overrideLogicalId"></a>

```typescript
public overrideLogicalId(newLogicalId: string): void
```

Overrides the auto-generated logical ID with a specific ID.

###### `newLogicalId`<sup>Required</sup> <a name="newLogicalId" id="@cdktn/provider-aws.dataAwsTimestreaminfluxdbDbBackups.DataAwsTimestreaminfluxdbDbBackups.overrideLogicalId.parameter.newLogicalId"></a>

- *Type:* string

The new logical ID to use for this stack element.

---

##### `resetOverrideLogicalId` <a name="resetOverrideLogicalId" id="@cdktn/provider-aws.dataAwsTimestreaminfluxdbDbBackups.DataAwsTimestreaminfluxdbDbBackups.resetOverrideLogicalId"></a>

```typescript
public resetOverrideLogicalId(): void
```

Resets a previously passed logical Id to use the auto-generated logical id again.

##### `toHclTerraform` <a name="toHclTerraform" id="@cdktn/provider-aws.dataAwsTimestreaminfluxdbDbBackups.DataAwsTimestreaminfluxdbDbBackups.toHclTerraform"></a>

```typescript
public toHclTerraform(): any
```

Adds this resource to the terraform JSON output.

##### `toMetadata` <a name="toMetadata" id="@cdktn/provider-aws.dataAwsTimestreaminfluxdbDbBackups.DataAwsTimestreaminfluxdbDbBackups.toMetadata"></a>

```typescript
public toMetadata(): any
```

##### `toTerraform` <a name="toTerraform" id="@cdktn/provider-aws.dataAwsTimestreaminfluxdbDbBackups.DataAwsTimestreaminfluxdbDbBackups.toTerraform"></a>

```typescript
public toTerraform(): any
```

Adds this resource to the terraform JSON output.

##### `addDependsOn` <a name="addDependsOn" id="@cdktn/provider-aws.dataAwsTimestreaminfluxdbDbBackups.DataAwsTimestreaminfluxdbDbBackups.addDependsOn"></a>

```typescript
public addDependsOn(dependency: ITerraformDependable): void
```

Adds a dependency on another element, rendered in `depends_on` after the existing entries of `dependsOn`.

###### `dependency`<sup>Required</sup> <a name="dependency" id="@cdktn/provider-aws.dataAwsTimestreaminfluxdbDbBackups.DataAwsTimestreaminfluxdbDbBackups.addDependsOn.parameter.dependency"></a>

- *Type:* cdktn.ITerraformDependable

---

##### `getAnyMapAttribute` <a name="getAnyMapAttribute" id="@cdktn/provider-aws.dataAwsTimestreaminfluxdbDbBackups.DataAwsTimestreaminfluxdbDbBackups.getAnyMapAttribute"></a>

```typescript
public getAnyMapAttribute(terraformAttribute: string): {[ key: string ]: any}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-aws.dataAwsTimestreaminfluxdbDbBackups.DataAwsTimestreaminfluxdbDbBackups.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getBooleanAttribute` <a name="getBooleanAttribute" id="@cdktn/provider-aws.dataAwsTimestreaminfluxdbDbBackups.DataAwsTimestreaminfluxdbDbBackups.getBooleanAttribute"></a>

```typescript
public getBooleanAttribute(terraformAttribute: string): IResolvable
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-aws.dataAwsTimestreaminfluxdbDbBackups.DataAwsTimestreaminfluxdbDbBackups.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getBooleanMapAttribute` <a name="getBooleanMapAttribute" id="@cdktn/provider-aws.dataAwsTimestreaminfluxdbDbBackups.DataAwsTimestreaminfluxdbDbBackups.getBooleanMapAttribute"></a>

```typescript
public getBooleanMapAttribute(terraformAttribute: string): {[ key: string ]: boolean}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-aws.dataAwsTimestreaminfluxdbDbBackups.DataAwsTimestreaminfluxdbDbBackups.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getListAttribute` <a name="getListAttribute" id="@cdktn/provider-aws.dataAwsTimestreaminfluxdbDbBackups.DataAwsTimestreaminfluxdbDbBackups.getListAttribute"></a>

```typescript
public getListAttribute(terraformAttribute: string): string[]
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-aws.dataAwsTimestreaminfluxdbDbBackups.DataAwsTimestreaminfluxdbDbBackups.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getNumberAttribute` <a name="getNumberAttribute" id="@cdktn/provider-aws.dataAwsTimestreaminfluxdbDbBackups.DataAwsTimestreaminfluxdbDbBackups.getNumberAttribute"></a>

```typescript
public getNumberAttribute(terraformAttribute: string): number
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-aws.dataAwsTimestreaminfluxdbDbBackups.DataAwsTimestreaminfluxdbDbBackups.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getNumberListAttribute` <a name="getNumberListAttribute" id="@cdktn/provider-aws.dataAwsTimestreaminfluxdbDbBackups.DataAwsTimestreaminfluxdbDbBackups.getNumberListAttribute"></a>

```typescript
public getNumberListAttribute(terraformAttribute: string): number[]
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-aws.dataAwsTimestreaminfluxdbDbBackups.DataAwsTimestreaminfluxdbDbBackups.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getNumberMapAttribute` <a name="getNumberMapAttribute" id="@cdktn/provider-aws.dataAwsTimestreaminfluxdbDbBackups.DataAwsTimestreaminfluxdbDbBackups.getNumberMapAttribute"></a>

```typescript
public getNumberMapAttribute(terraformAttribute: string): {[ key: string ]: number}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-aws.dataAwsTimestreaminfluxdbDbBackups.DataAwsTimestreaminfluxdbDbBackups.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getStringAttribute` <a name="getStringAttribute" id="@cdktn/provider-aws.dataAwsTimestreaminfluxdbDbBackups.DataAwsTimestreaminfluxdbDbBackups.getStringAttribute"></a>

```typescript
public getStringAttribute(terraformAttribute: string): string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-aws.dataAwsTimestreaminfluxdbDbBackups.DataAwsTimestreaminfluxdbDbBackups.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getStringMapAttribute` <a name="getStringMapAttribute" id="@cdktn/provider-aws.dataAwsTimestreaminfluxdbDbBackups.DataAwsTimestreaminfluxdbDbBackups.getStringMapAttribute"></a>

```typescript
public getStringMapAttribute(terraformAttribute: string): {[ key: string ]: string}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-aws.dataAwsTimestreaminfluxdbDbBackups.DataAwsTimestreaminfluxdbDbBackups.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `instanceFqn` <a name="instanceFqn" id="@cdktn/provider-aws.dataAwsTimestreaminfluxdbDbBackups.DataAwsTimestreaminfluxdbDbBackups.instanceFqn"></a>

```typescript
public instanceFqn(key: string | number): string
```

Address of one instance of this data source when it was created with `forEach` or `count`, usable wherever an `fqn` is, e.g. to reach an attribute of that instance with `Fn.lookupNested(res.instanceFqn("key"), ["attr"])`, which renders `data.type.id["key"].attr`. `Fn.lookupNested(res.fqn, ["key", "attr"])` would render `data.type.id.key.attr`, which Terraform rejects for `for_each`.

###### `key`<sup>Required</sup> <a name="key" id="@cdktn/provider-aws.dataAwsTimestreaminfluxdbDbBackups.DataAwsTimestreaminfluxdbDbBackups.instanceFqn.parameter.key"></a>

- *Type:* string | number

the `for_each` key (string) or `count` index (number);

may be a
token, in which case it renders as `data.type.id[<expression>]`

---

##### `interpolationForAttribute` <a name="interpolationForAttribute" id="@cdktn/provider-aws.dataAwsTimestreaminfluxdbDbBackups.DataAwsTimestreaminfluxdbDbBackups.interpolationForAttribute"></a>

```typescript
public interpolationForAttribute(terraformAttribute: string): IResolvable
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-aws.dataAwsTimestreaminfluxdbDbBackups.DataAwsTimestreaminfluxdbDbBackups.interpolationForAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `resetDbResourceId` <a name="resetDbResourceId" id="@cdktn/provider-aws.dataAwsTimestreaminfluxdbDbBackups.DataAwsTimestreaminfluxdbDbBackups.resetDbResourceId"></a>

```typescript
public resetDbResourceId(): void
```

##### `resetRegion` <a name="resetRegion" id="@cdktn/provider-aws.dataAwsTimestreaminfluxdbDbBackups.DataAwsTimestreaminfluxdbDbBackups.resetRegion"></a>

```typescript
public resetRegion(): void
```

#### Static Functions <a name="Static Functions" id="Static Functions"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-aws.dataAwsTimestreaminfluxdbDbBackups.DataAwsTimestreaminfluxdbDbBackups.isConstruct">isConstruct</a></code> | Checks if `x` is a construct. |
| <code><a href="#@cdktn/provider-aws.dataAwsTimestreaminfluxdbDbBackups.DataAwsTimestreaminfluxdbDbBackups.isTerraformElement">isTerraformElement</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.dataAwsTimestreaminfluxdbDbBackups.DataAwsTimestreaminfluxdbDbBackups.isTerraformDataSource">isTerraformDataSource</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.dataAwsTimestreaminfluxdbDbBackups.DataAwsTimestreaminfluxdbDbBackups.generateConfigForImport">generateConfigForImport</a></code> | Generates CDKTN code for importing a DataAwsTimestreaminfluxdbDbBackups resource upon running "cdktn plan <stack-name>". |

---

##### `isConstruct` <a name="isConstruct" id="@cdktn/provider-aws.dataAwsTimestreaminfluxdbDbBackups.DataAwsTimestreaminfluxdbDbBackups.isConstruct"></a>

```typescript
import { dataAwsTimestreaminfluxdbDbBackups } from '@cdktn/provider-aws'

dataAwsTimestreaminfluxdbDbBackups.DataAwsTimestreaminfluxdbDbBackups.isConstruct(x: any)
```

Checks if `x` is a construct.

Use this method instead of `instanceof` to properly detect `Construct`
instances, even when the construct library is symlinked.

Explanation: in JavaScript, multiple copies of the `constructs` library on
disk are seen as independent, completely different libraries. As a
consequence, the class `Construct` in each copy of the `constructs` library
is seen as a different class, and an instance of one class will not test as
`instanceof` the other class. `npm install` will not create installations
like this, but users may manually symlink construct libraries together or
use a monorepo tool: in those cases, multiple copies of the `constructs`
library can be accidentally installed, and `instanceof` will behave
unpredictably. It is safest to avoid using `instanceof`, and using
this type-testing method instead.

###### `x`<sup>Required</sup> <a name="x" id="@cdktn/provider-aws.dataAwsTimestreaminfluxdbDbBackups.DataAwsTimestreaminfluxdbDbBackups.isConstruct.parameter.x"></a>

- *Type:* any

Any object.

---

##### `isTerraformElement` <a name="isTerraformElement" id="@cdktn/provider-aws.dataAwsTimestreaminfluxdbDbBackups.DataAwsTimestreaminfluxdbDbBackups.isTerraformElement"></a>

```typescript
import { dataAwsTimestreaminfluxdbDbBackups } from '@cdktn/provider-aws'

dataAwsTimestreaminfluxdbDbBackups.DataAwsTimestreaminfluxdbDbBackups.isTerraformElement(x: any)
```

###### `x`<sup>Required</sup> <a name="x" id="@cdktn/provider-aws.dataAwsTimestreaminfluxdbDbBackups.DataAwsTimestreaminfluxdbDbBackups.isTerraformElement.parameter.x"></a>

- *Type:* any

---

##### `isTerraformDataSource` <a name="isTerraformDataSource" id="@cdktn/provider-aws.dataAwsTimestreaminfluxdbDbBackups.DataAwsTimestreaminfluxdbDbBackups.isTerraformDataSource"></a>

```typescript
import { dataAwsTimestreaminfluxdbDbBackups } from '@cdktn/provider-aws'

dataAwsTimestreaminfluxdbDbBackups.DataAwsTimestreaminfluxdbDbBackups.isTerraformDataSource(x: any)
```

###### `x`<sup>Required</sup> <a name="x" id="@cdktn/provider-aws.dataAwsTimestreaminfluxdbDbBackups.DataAwsTimestreaminfluxdbDbBackups.isTerraformDataSource.parameter.x"></a>

- *Type:* any

---

##### `generateConfigForImport` <a name="generateConfigForImport" id="@cdktn/provider-aws.dataAwsTimestreaminfluxdbDbBackups.DataAwsTimestreaminfluxdbDbBackups.generateConfigForImport"></a>

```typescript
import { dataAwsTimestreaminfluxdbDbBackups } from '@cdktn/provider-aws'

dataAwsTimestreaminfluxdbDbBackups.DataAwsTimestreaminfluxdbDbBackups.generateConfigForImport(scope: Construct, importToId: string, importFromId: string, provider?: TerraformProvider)
```

Generates CDKTN code for importing a DataAwsTimestreaminfluxdbDbBackups resource upon running "cdktn plan <stack-name>".

###### `scope`<sup>Required</sup> <a name="scope" id="@cdktn/provider-aws.dataAwsTimestreaminfluxdbDbBackups.DataAwsTimestreaminfluxdbDbBackups.generateConfigForImport.parameter.scope"></a>

- *Type:* constructs.Construct

The scope in which to define this construct.

---

###### `importToId`<sup>Required</sup> <a name="importToId" id="@cdktn/provider-aws.dataAwsTimestreaminfluxdbDbBackups.DataAwsTimestreaminfluxdbDbBackups.generateConfigForImport.parameter.importToId"></a>

- *Type:* string

The construct id used in the generated config for the DataAwsTimestreaminfluxdbDbBackups to import.

---

###### `importFromId`<sup>Required</sup> <a name="importFromId" id="@cdktn/provider-aws.dataAwsTimestreaminfluxdbDbBackups.DataAwsTimestreaminfluxdbDbBackups.generateConfigForImport.parameter.importFromId"></a>

- *Type:* string

The id of the existing DataAwsTimestreaminfluxdbDbBackups that should be imported.

Refer to the {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/data-sources/timestreaminfluxdb_db_backups#import | import section} in the documentation of this resource for the id to use

---

###### `provider`<sup>Optional</sup> <a name="provider" id="@cdktn/provider-aws.dataAwsTimestreaminfluxdbDbBackups.DataAwsTimestreaminfluxdbDbBackups.generateConfigForImport.parameter.provider"></a>

- *Type:* cdktn.TerraformProvider

? Optional instance of the provider where the DataAwsTimestreaminfluxdbDbBackups to import is found.

---

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-aws.dataAwsTimestreaminfluxdbDbBackups.DataAwsTimestreaminfluxdbDbBackups.property.node">node</a></code> | <code>constructs.Node</code> | The tree node. |
| <code><a href="#@cdktn/provider-aws.dataAwsTimestreaminfluxdbDbBackups.DataAwsTimestreaminfluxdbDbBackups.property.cdktfStack">cdktfStack</a></code> | <code>cdktn.TerraformStack</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.dataAwsTimestreaminfluxdbDbBackups.DataAwsTimestreaminfluxdbDbBackups.property.fqn">fqn</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.dataAwsTimestreaminfluxdbDbBackups.DataAwsTimestreaminfluxdbDbBackups.property.friendlyUniqueId">friendlyUniqueId</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.dataAwsTimestreaminfluxdbDbBackups.DataAwsTimestreaminfluxdbDbBackups.property.terraformMetaArguments">terraformMetaArguments</a></code> | <code>{[ key: string ]: any}</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.dataAwsTimestreaminfluxdbDbBackups.DataAwsTimestreaminfluxdbDbBackups.property.terraformResourceType">terraformResourceType</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.dataAwsTimestreaminfluxdbDbBackups.DataAwsTimestreaminfluxdbDbBackups.property.terraformGeneratorMetadata">terraformGeneratorMetadata</a></code> | <code>cdktn.TerraformProviderGeneratorMetadata</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.dataAwsTimestreaminfluxdbDbBackups.DataAwsTimestreaminfluxdbDbBackups.property.count">count</a></code> | <code>number \| cdktn.TerraformCount</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.dataAwsTimestreaminfluxdbDbBackups.DataAwsTimestreaminfluxdbDbBackups.property.dependsOn">dependsOn</a></code> | <code>string[]</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.dataAwsTimestreaminfluxdbDbBackups.DataAwsTimestreaminfluxdbDbBackups.property.forEach">forEach</a></code> | <code>cdktn.ITerraformIterator</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.dataAwsTimestreaminfluxdbDbBackups.DataAwsTimestreaminfluxdbDbBackups.property.lifecycle">lifecycle</a></code> | <code>cdktn.TerraformResourceLifecycle</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.dataAwsTimestreaminfluxdbDbBackups.DataAwsTimestreaminfluxdbDbBackups.property.provider">provider</a></code> | <code>cdktn.TerraformProvider</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.dataAwsTimestreaminfluxdbDbBackups.DataAwsTimestreaminfluxdbDbBackups.property.backups">backups</a></code> | <code><a href="#@cdktn/provider-aws.dataAwsTimestreaminfluxdbDbBackups.DataAwsTimestreaminfluxdbDbBackupsBackupsList">DataAwsTimestreaminfluxdbDbBackupsBackupsList</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.dataAwsTimestreaminfluxdbDbBackups.DataAwsTimestreaminfluxdbDbBackups.property.dbResourceIdInput">dbResourceIdInput</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.dataAwsTimestreaminfluxdbDbBackups.DataAwsTimestreaminfluxdbDbBackups.property.regionInput">regionInput</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.dataAwsTimestreaminfluxdbDbBackups.DataAwsTimestreaminfluxdbDbBackups.property.dbResourceId">dbResourceId</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.dataAwsTimestreaminfluxdbDbBackups.DataAwsTimestreaminfluxdbDbBackups.property.region">region</a></code> | <code>string</code> | *No description.* |

---

##### `node`<sup>Required</sup> <a name="node" id="@cdktn/provider-aws.dataAwsTimestreaminfluxdbDbBackups.DataAwsTimestreaminfluxdbDbBackups.property.node"></a>

```typescript
public readonly node: Node;
```

- *Type:* constructs.Node

The tree node.

---

##### `cdktfStack`<sup>Required</sup> <a name="cdktfStack" id="@cdktn/provider-aws.dataAwsTimestreaminfluxdbDbBackups.DataAwsTimestreaminfluxdbDbBackups.property.cdktfStack"></a>

```typescript
public readonly cdktfStack: TerraformStack;
```

- *Type:* cdktn.TerraformStack

---

##### `fqn`<sup>Required</sup> <a name="fqn" id="@cdktn/provider-aws.dataAwsTimestreaminfluxdbDbBackups.DataAwsTimestreaminfluxdbDbBackups.property.fqn"></a>

```typescript
public readonly fqn: string;
```

- *Type:* string

---

##### `friendlyUniqueId`<sup>Required</sup> <a name="friendlyUniqueId" id="@cdktn/provider-aws.dataAwsTimestreaminfluxdbDbBackups.DataAwsTimestreaminfluxdbDbBackups.property.friendlyUniqueId"></a>

```typescript
public readonly friendlyUniqueId: string;
```

- *Type:* string

---

##### `terraformMetaArguments`<sup>Required</sup> <a name="terraformMetaArguments" id="@cdktn/provider-aws.dataAwsTimestreaminfluxdbDbBackups.DataAwsTimestreaminfluxdbDbBackups.property.terraformMetaArguments"></a>

```typescript
public readonly terraformMetaArguments: {[ key: string ]: any};
```

- *Type:* {[ key: string ]: any}

---

##### `terraformResourceType`<sup>Required</sup> <a name="terraformResourceType" id="@cdktn/provider-aws.dataAwsTimestreaminfluxdbDbBackups.DataAwsTimestreaminfluxdbDbBackups.property.terraformResourceType"></a>

```typescript
public readonly terraformResourceType: string;
```

- *Type:* string

---

##### `terraformGeneratorMetadata`<sup>Optional</sup> <a name="terraformGeneratorMetadata" id="@cdktn/provider-aws.dataAwsTimestreaminfluxdbDbBackups.DataAwsTimestreaminfluxdbDbBackups.property.terraformGeneratorMetadata"></a>

```typescript
public readonly terraformGeneratorMetadata: TerraformProviderGeneratorMetadata;
```

- *Type:* cdktn.TerraformProviderGeneratorMetadata

---

##### `count`<sup>Optional</sup> <a name="count" id="@cdktn/provider-aws.dataAwsTimestreaminfluxdbDbBackups.DataAwsTimestreaminfluxdbDbBackups.property.count"></a>

```typescript
public readonly count: number | TerraformCount;
```

- *Type:* number | cdktn.TerraformCount

---

##### `dependsOn`<sup>Optional</sup> <a name="dependsOn" id="@cdktn/provider-aws.dataAwsTimestreaminfluxdbDbBackups.DataAwsTimestreaminfluxdbDbBackups.property.dependsOn"></a>

```typescript
public readonly dependsOn: string[];
```

- *Type:* string[]

---

##### `forEach`<sup>Optional</sup> <a name="forEach" id="@cdktn/provider-aws.dataAwsTimestreaminfluxdbDbBackups.DataAwsTimestreaminfluxdbDbBackups.property.forEach"></a>

```typescript
public readonly forEach: ITerraformIterator;
```

- *Type:* cdktn.ITerraformIterator

---

##### `lifecycle`<sup>Optional</sup> <a name="lifecycle" id="@cdktn/provider-aws.dataAwsTimestreaminfluxdbDbBackups.DataAwsTimestreaminfluxdbDbBackups.property.lifecycle"></a>

```typescript
public readonly lifecycle: TerraformResourceLifecycle;
```

- *Type:* cdktn.TerraformResourceLifecycle

---

##### `provider`<sup>Optional</sup> <a name="provider" id="@cdktn/provider-aws.dataAwsTimestreaminfluxdbDbBackups.DataAwsTimestreaminfluxdbDbBackups.property.provider"></a>

```typescript
public readonly provider: TerraformProvider;
```

- *Type:* cdktn.TerraformProvider

---

##### `backups`<sup>Required</sup> <a name="backups" id="@cdktn/provider-aws.dataAwsTimestreaminfluxdbDbBackups.DataAwsTimestreaminfluxdbDbBackups.property.backups"></a>

```typescript
public readonly backups: DataAwsTimestreaminfluxdbDbBackupsBackupsList;
```

- *Type:* <a href="#@cdktn/provider-aws.dataAwsTimestreaminfluxdbDbBackups.DataAwsTimestreaminfluxdbDbBackupsBackupsList">DataAwsTimestreaminfluxdbDbBackupsBackupsList</a>

---

##### `dbResourceIdInput`<sup>Optional</sup> <a name="dbResourceIdInput" id="@cdktn/provider-aws.dataAwsTimestreaminfluxdbDbBackups.DataAwsTimestreaminfluxdbDbBackups.property.dbResourceIdInput"></a>

```typescript
public readonly dbResourceIdInput: string;
```

- *Type:* string

---

##### `regionInput`<sup>Optional</sup> <a name="regionInput" id="@cdktn/provider-aws.dataAwsTimestreaminfluxdbDbBackups.DataAwsTimestreaminfluxdbDbBackups.property.regionInput"></a>

```typescript
public readonly regionInput: string;
```

- *Type:* string

---

##### `dbResourceId`<sup>Required</sup> <a name="dbResourceId" id="@cdktn/provider-aws.dataAwsTimestreaminfluxdbDbBackups.DataAwsTimestreaminfluxdbDbBackups.property.dbResourceId"></a>

```typescript
public readonly dbResourceId: string;
```

- *Type:* string

---

##### `region`<sup>Required</sup> <a name="region" id="@cdktn/provider-aws.dataAwsTimestreaminfluxdbDbBackups.DataAwsTimestreaminfluxdbDbBackups.property.region"></a>

```typescript
public readonly region: string;
```

- *Type:* string

---

#### Constants <a name="Constants" id="Constants"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-aws.dataAwsTimestreaminfluxdbDbBackups.DataAwsTimestreaminfluxdbDbBackups.property.tfResourceType">tfResourceType</a></code> | <code>string</code> | *No description.* |

---

##### `tfResourceType`<sup>Required</sup> <a name="tfResourceType" id="@cdktn/provider-aws.dataAwsTimestreaminfluxdbDbBackups.DataAwsTimestreaminfluxdbDbBackups.property.tfResourceType"></a>

```typescript
public readonly tfResourceType: string;
```

- *Type:* string

---

## Structs <a name="Structs" id="Structs"></a>

### DataAwsTimestreaminfluxdbDbBackupsBackups <a name="DataAwsTimestreaminfluxdbDbBackupsBackups" id="@cdktn/provider-aws.dataAwsTimestreaminfluxdbDbBackups.DataAwsTimestreaminfluxdbDbBackupsBackups"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-aws.dataAwsTimestreaminfluxdbDbBackups.DataAwsTimestreaminfluxdbDbBackupsBackups.Initializer"></a>

```typescript
import { dataAwsTimestreaminfluxdbDbBackups } from '@cdktn/provider-aws'

const dataAwsTimestreaminfluxdbDbBackupsBackups: dataAwsTimestreaminfluxdbDbBackups.DataAwsTimestreaminfluxdbDbBackupsBackups = { ... }
```


### DataAwsTimestreaminfluxdbDbBackupsConfig <a name="DataAwsTimestreaminfluxdbDbBackupsConfig" id="@cdktn/provider-aws.dataAwsTimestreaminfluxdbDbBackups.DataAwsTimestreaminfluxdbDbBackupsConfig"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-aws.dataAwsTimestreaminfluxdbDbBackups.DataAwsTimestreaminfluxdbDbBackupsConfig.Initializer"></a>

```typescript
import { dataAwsTimestreaminfluxdbDbBackups } from '@cdktn/provider-aws'

const dataAwsTimestreaminfluxdbDbBackupsConfig: dataAwsTimestreaminfluxdbDbBackups.DataAwsTimestreaminfluxdbDbBackupsConfig = { ... }
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-aws.dataAwsTimestreaminfluxdbDbBackups.DataAwsTimestreaminfluxdbDbBackupsConfig.property.connection">connection</a></code> | <code>cdktn.SSHProvisionerConnection \| cdktn.WinrmProvisionerConnection</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.dataAwsTimestreaminfluxdbDbBackups.DataAwsTimestreaminfluxdbDbBackupsConfig.property.count">count</a></code> | <code>number \| cdktn.TerraformCount</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.dataAwsTimestreaminfluxdbDbBackups.DataAwsTimestreaminfluxdbDbBackupsConfig.property.dependsOn">dependsOn</a></code> | <code>cdktn.ITerraformDependable[]</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.dataAwsTimestreaminfluxdbDbBackups.DataAwsTimestreaminfluxdbDbBackupsConfig.property.forEach">forEach</a></code> | <code>cdktn.ITerraformIterator</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.dataAwsTimestreaminfluxdbDbBackups.DataAwsTimestreaminfluxdbDbBackupsConfig.property.lifecycle">lifecycle</a></code> | <code>cdktn.TerraformResourceLifecycle</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.dataAwsTimestreaminfluxdbDbBackups.DataAwsTimestreaminfluxdbDbBackupsConfig.property.provider">provider</a></code> | <code>cdktn.TerraformProvider</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.dataAwsTimestreaminfluxdbDbBackups.DataAwsTimestreaminfluxdbDbBackupsConfig.property.provisioners">provisioners</a></code> | <code>cdktn.FileProvisioner \| cdktn.LocalExecProvisioner \| cdktn.RemoteExecProvisioner[]</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.dataAwsTimestreaminfluxdbDbBackups.DataAwsTimestreaminfluxdbDbBackupsConfig.property.dbResourceId">dbResourceId</a></code> | <code>string</code> | The id of the DB instance or DB cluster to list backups for. |
| <code><a href="#@cdktn/provider-aws.dataAwsTimestreaminfluxdbDbBackups.DataAwsTimestreaminfluxdbDbBackupsConfig.property.region">region</a></code> | <code>string</code> | Region where this resource will be [managed](https://docs.aws.amazon.com/general/latest/gr/rande.html#regional-endpoints). Defaults to the Region set in the [provider configuration](https://registry.terraform.io/providers/hashicorp/aws/latest/docs#aws-configuration-reference). |

---

##### `connection`<sup>Optional</sup> <a name="connection" id="@cdktn/provider-aws.dataAwsTimestreaminfluxdbDbBackups.DataAwsTimestreaminfluxdbDbBackupsConfig.property.connection"></a>

```typescript
public readonly connection: SSHProvisionerConnection | WinrmProvisionerConnection;
```

- *Type:* cdktn.SSHProvisionerConnection | cdktn.WinrmProvisionerConnection

---

##### `count`<sup>Optional</sup> <a name="count" id="@cdktn/provider-aws.dataAwsTimestreaminfluxdbDbBackups.DataAwsTimestreaminfluxdbDbBackupsConfig.property.count"></a>

```typescript
public readonly count: number | TerraformCount;
```

- *Type:* number | cdktn.TerraformCount

---

##### `dependsOn`<sup>Optional</sup> <a name="dependsOn" id="@cdktn/provider-aws.dataAwsTimestreaminfluxdbDbBackups.DataAwsTimestreaminfluxdbDbBackupsConfig.property.dependsOn"></a>

```typescript
public readonly dependsOn: ITerraformDependable[];
```

- *Type:* cdktn.ITerraformDependable[]

---

##### `forEach`<sup>Optional</sup> <a name="forEach" id="@cdktn/provider-aws.dataAwsTimestreaminfluxdbDbBackups.DataAwsTimestreaminfluxdbDbBackupsConfig.property.forEach"></a>

```typescript
public readonly forEach: ITerraformIterator;
```

- *Type:* cdktn.ITerraformIterator

---

##### `lifecycle`<sup>Optional</sup> <a name="lifecycle" id="@cdktn/provider-aws.dataAwsTimestreaminfluxdbDbBackups.DataAwsTimestreaminfluxdbDbBackupsConfig.property.lifecycle"></a>

```typescript
public readonly lifecycle: TerraformResourceLifecycle;
```

- *Type:* cdktn.TerraformResourceLifecycle

---

##### `provider`<sup>Optional</sup> <a name="provider" id="@cdktn/provider-aws.dataAwsTimestreaminfluxdbDbBackups.DataAwsTimestreaminfluxdbDbBackupsConfig.property.provider"></a>

```typescript
public readonly provider: TerraformProvider;
```

- *Type:* cdktn.TerraformProvider

---

##### `provisioners`<sup>Optional</sup> <a name="provisioners" id="@cdktn/provider-aws.dataAwsTimestreaminfluxdbDbBackups.DataAwsTimestreaminfluxdbDbBackupsConfig.property.provisioners"></a>

```typescript
public readonly provisioners: (FileProvisioner | LocalExecProvisioner | RemoteExecProvisioner)[];
```

- *Type:* cdktn.FileProvisioner | cdktn.LocalExecProvisioner | cdktn.RemoteExecProvisioner[]

---

##### `dbResourceId`<sup>Optional</sup> <a name="dbResourceId" id="@cdktn/provider-aws.dataAwsTimestreaminfluxdbDbBackups.DataAwsTimestreaminfluxdbDbBackupsConfig.property.dbResourceId"></a>

```typescript
public readonly dbResourceId: string;
```

- *Type:* string

The id of the DB instance or DB cluster to list backups for.

If omitted, all backups in the account and Region are returned.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/data-sources/timestreaminfluxdb_db_backups#db_resource_id | DataAwsTimestreaminfluxdbDbBackups#db_resource_id}

---

##### `region`<sup>Optional</sup> <a name="region" id="@cdktn/provider-aws.dataAwsTimestreaminfluxdbDbBackups.DataAwsTimestreaminfluxdbDbBackupsConfig.property.region"></a>

```typescript
public readonly region: string;
```

- *Type:* string

Region where this resource will be [managed](https://docs.aws.amazon.com/general/latest/gr/rande.html#regional-endpoints). Defaults to the Region set in the [provider configuration](https://registry.terraform.io/providers/hashicorp/aws/latest/docs#aws-configuration-reference).

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/data-sources/timestreaminfluxdb_db_backups#region | DataAwsTimestreaminfluxdbDbBackups#region}

---

## Classes <a name="Classes" id="Classes"></a>

### DataAwsTimestreaminfluxdbDbBackupsBackupsList <a name="DataAwsTimestreaminfluxdbDbBackupsBackupsList" id="@cdktn/provider-aws.dataAwsTimestreaminfluxdbDbBackups.DataAwsTimestreaminfluxdbDbBackupsBackupsList"></a>

- *Implements:* cdktn.ITerraformAddressable, cdktn.IResolvable

#### Initializers <a name="Initializers" id="@cdktn/provider-aws.dataAwsTimestreaminfluxdbDbBackups.DataAwsTimestreaminfluxdbDbBackupsBackupsList.Initializer"></a>

```typescript
import { dataAwsTimestreaminfluxdbDbBackups } from '@cdktn/provider-aws'

new dataAwsTimestreaminfluxdbDbBackups.DataAwsTimestreaminfluxdbDbBackupsBackupsList(terraformResource: IInterpolatingParent, terraformAttribute: string, wrapsSet: boolean)
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-aws.dataAwsTimestreaminfluxdbDbBackups.DataAwsTimestreaminfluxdbDbBackupsBackupsList.Initializer.parameter.terraformResource">terraformResource</a></code> | <code>cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-aws.dataAwsTimestreaminfluxdbDbBackups.DataAwsTimestreaminfluxdbDbBackupsBackupsList.Initializer.parameter.terraformAttribute">terraformAttribute</a></code> | <code>string</code> | The attribute on the parent resource this class is referencing. |
| <code><a href="#@cdktn/provider-aws.dataAwsTimestreaminfluxdbDbBackups.DataAwsTimestreaminfluxdbDbBackupsBackupsList.Initializer.parameter.wrapsSet">wrapsSet</a></code> | <code>boolean</code> | whether the list is wrapping a set (will add tolist() to be able to access an item via an index). |

---

##### `terraformResource`<sup>Required</sup> <a name="terraformResource" id="@cdktn/provider-aws.dataAwsTimestreaminfluxdbDbBackups.DataAwsTimestreaminfluxdbDbBackupsBackupsList.Initializer.parameter.terraformResource"></a>

- *Type:* cdktn.IInterpolatingParent

The parent resource.

---

##### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-aws.dataAwsTimestreaminfluxdbDbBackups.DataAwsTimestreaminfluxdbDbBackupsBackupsList.Initializer.parameter.terraformAttribute"></a>

- *Type:* string

The attribute on the parent resource this class is referencing.

---

##### `wrapsSet`<sup>Required</sup> <a name="wrapsSet" id="@cdktn/provider-aws.dataAwsTimestreaminfluxdbDbBackups.DataAwsTimestreaminfluxdbDbBackupsBackupsList.Initializer.parameter.wrapsSet"></a>

- *Type:* boolean

whether the list is wrapping a set (will add tolist() to be able to access an item via an index).

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-aws.dataAwsTimestreaminfluxdbDbBackups.DataAwsTimestreaminfluxdbDbBackupsBackupsList.allWithMapKey">allWithMapKey</a></code> | Creating an iterator for this complex list. |
| <code><a href="#@cdktn/provider-aws.dataAwsTimestreaminfluxdbDbBackups.DataAwsTimestreaminfluxdbDbBackupsBackupsList.computeFqn">computeFqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.dataAwsTimestreaminfluxdbDbBackups.DataAwsTimestreaminfluxdbDbBackupsBackupsList.resolve">resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-aws.dataAwsTimestreaminfluxdbDbBackups.DataAwsTimestreaminfluxdbDbBackupsBackupsList.toString">toString</a></code> | Return a string representation of this resolvable object. |
| <code><a href="#@cdktn/provider-aws.dataAwsTimestreaminfluxdbDbBackups.DataAwsTimestreaminfluxdbDbBackupsBackupsList.get">get</a></code> | *No description.* |

---

##### `allWithMapKey` <a name="allWithMapKey" id="@cdktn/provider-aws.dataAwsTimestreaminfluxdbDbBackups.DataAwsTimestreaminfluxdbDbBackupsBackupsList.allWithMapKey"></a>

```typescript
public allWithMapKey(mapKeyAttributeName: string): DynamicListTerraformIterator
```

Creating an iterator for this complex list.

The list will be converted into a map with the mapKeyAttributeName as the key.

###### `mapKeyAttributeName`<sup>Required</sup> <a name="mapKeyAttributeName" id="@cdktn/provider-aws.dataAwsTimestreaminfluxdbDbBackups.DataAwsTimestreaminfluxdbDbBackupsBackupsList.allWithMapKey.parameter.mapKeyAttributeName"></a>

- *Type:* string

---

##### `computeFqn` <a name="computeFqn" id="@cdktn/provider-aws.dataAwsTimestreaminfluxdbDbBackups.DataAwsTimestreaminfluxdbDbBackupsBackupsList.computeFqn"></a>

```typescript
public computeFqn(): string
```

##### `resolve` <a name="resolve" id="@cdktn/provider-aws.dataAwsTimestreaminfluxdbDbBackups.DataAwsTimestreaminfluxdbDbBackupsBackupsList.resolve"></a>

```typescript
public resolve(_context: IResolveContext): any
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-aws.dataAwsTimestreaminfluxdbDbBackups.DataAwsTimestreaminfluxdbDbBackupsBackupsList.resolve.parameter._context"></a>

- *Type:* cdktn.IResolveContext

---

##### `toString` <a name="toString" id="@cdktn/provider-aws.dataAwsTimestreaminfluxdbDbBackups.DataAwsTimestreaminfluxdbDbBackupsBackupsList.toString"></a>

```typescript
public toString(): string
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `get` <a name="get" id="@cdktn/provider-aws.dataAwsTimestreaminfluxdbDbBackups.DataAwsTimestreaminfluxdbDbBackupsBackupsList.get"></a>

```typescript
public get(index: number): DataAwsTimestreaminfluxdbDbBackupsBackupsOutputReference
```

###### `index`<sup>Required</sup> <a name="index" id="@cdktn/provider-aws.dataAwsTimestreaminfluxdbDbBackups.DataAwsTimestreaminfluxdbDbBackupsBackupsList.get.parameter.index"></a>

- *Type:* number

the index of the item to return.

---


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-aws.dataAwsTimestreaminfluxdbDbBackups.DataAwsTimestreaminfluxdbDbBackupsBackupsList.property.creationStack">creationStack</a></code> | <code>string[]</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-aws.dataAwsTimestreaminfluxdbDbBackups.DataAwsTimestreaminfluxdbDbBackupsBackupsList.property.fqn">fqn</a></code> | <code>string</code> | *No description.* |

---

##### `creationStack`<sup>Required</sup> <a name="creationStack" id="@cdktn/provider-aws.dataAwsTimestreaminfluxdbDbBackups.DataAwsTimestreaminfluxdbDbBackupsBackupsList.property.creationStack"></a>

```typescript
public readonly creationStack: string[];
```

- *Type:* string[]

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `fqn`<sup>Required</sup> <a name="fqn" id="@cdktn/provider-aws.dataAwsTimestreaminfluxdbDbBackups.DataAwsTimestreaminfluxdbDbBackupsBackupsList.property.fqn"></a>

```typescript
public readonly fqn: string;
```

- *Type:* string

---


### DataAwsTimestreaminfluxdbDbBackupsBackupsOutputReference <a name="DataAwsTimestreaminfluxdbDbBackupsBackupsOutputReference" id="@cdktn/provider-aws.dataAwsTimestreaminfluxdbDbBackups.DataAwsTimestreaminfluxdbDbBackupsBackupsOutputReference"></a>

- *Implements:* cdktn.IInterpolatingParent, cdktn.IResolvable, cdktn.ITerraformAddressable

#### Initializers <a name="Initializers" id="@cdktn/provider-aws.dataAwsTimestreaminfluxdbDbBackups.DataAwsTimestreaminfluxdbDbBackupsBackupsOutputReference.Initializer"></a>

```typescript
import { dataAwsTimestreaminfluxdbDbBackups } from '@cdktn/provider-aws'

new dataAwsTimestreaminfluxdbDbBackups.DataAwsTimestreaminfluxdbDbBackupsBackupsOutputReference(terraformResource: IInterpolatingParent, terraformAttribute: string, complexObjectIndex: number, complexObjectIsFromSet: boolean)
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-aws.dataAwsTimestreaminfluxdbDbBackups.DataAwsTimestreaminfluxdbDbBackupsBackupsOutputReference.Initializer.parameter.terraformResource">terraformResource</a></code> | <code>cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-aws.dataAwsTimestreaminfluxdbDbBackups.DataAwsTimestreaminfluxdbDbBackupsBackupsOutputReference.Initializer.parameter.terraformAttribute">terraformAttribute</a></code> | <code>string</code> | The attribute on the parent resource this class is referencing. |
| <code><a href="#@cdktn/provider-aws.dataAwsTimestreaminfluxdbDbBackups.DataAwsTimestreaminfluxdbDbBackupsBackupsOutputReference.Initializer.parameter.complexObjectIndex">complexObjectIndex</a></code> | <code>number</code> | the index of this item in the list. |
| <code><a href="#@cdktn/provider-aws.dataAwsTimestreaminfluxdbDbBackups.DataAwsTimestreaminfluxdbDbBackupsBackupsOutputReference.Initializer.parameter.complexObjectIsFromSet">complexObjectIsFromSet</a></code> | <code>boolean</code> | whether the list is wrapping a set (will add tolist() to be able to access an item via an index). |

---

##### `terraformResource`<sup>Required</sup> <a name="terraformResource" id="@cdktn/provider-aws.dataAwsTimestreaminfluxdbDbBackups.DataAwsTimestreaminfluxdbDbBackupsBackupsOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* cdktn.IInterpolatingParent

The parent resource.

---

##### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-aws.dataAwsTimestreaminfluxdbDbBackups.DataAwsTimestreaminfluxdbDbBackupsBackupsOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* string

The attribute on the parent resource this class is referencing.

---

##### `complexObjectIndex`<sup>Required</sup> <a name="complexObjectIndex" id="@cdktn/provider-aws.dataAwsTimestreaminfluxdbDbBackups.DataAwsTimestreaminfluxdbDbBackupsBackupsOutputReference.Initializer.parameter.complexObjectIndex"></a>

- *Type:* number

the index of this item in the list.

---

##### `complexObjectIsFromSet`<sup>Required</sup> <a name="complexObjectIsFromSet" id="@cdktn/provider-aws.dataAwsTimestreaminfluxdbDbBackups.DataAwsTimestreaminfluxdbDbBackupsBackupsOutputReference.Initializer.parameter.complexObjectIsFromSet"></a>

- *Type:* boolean

whether the list is wrapping a set (will add tolist() to be able to access an item via an index).

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-aws.dataAwsTimestreaminfluxdbDbBackups.DataAwsTimestreaminfluxdbDbBackupsBackupsOutputReference.computeFqn">computeFqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.dataAwsTimestreaminfluxdbDbBackups.DataAwsTimestreaminfluxdbDbBackupsBackupsOutputReference.getAnyMapAttribute">getAnyMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.dataAwsTimestreaminfluxdbDbBackups.DataAwsTimestreaminfluxdbDbBackupsBackupsOutputReference.getBooleanAttribute">getBooleanAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.dataAwsTimestreaminfluxdbDbBackups.DataAwsTimestreaminfluxdbDbBackupsBackupsOutputReference.getBooleanMapAttribute">getBooleanMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.dataAwsTimestreaminfluxdbDbBackups.DataAwsTimestreaminfluxdbDbBackupsBackupsOutputReference.getListAttribute">getListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.dataAwsTimestreaminfluxdbDbBackups.DataAwsTimestreaminfluxdbDbBackupsBackupsOutputReference.getNumberAttribute">getNumberAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.dataAwsTimestreaminfluxdbDbBackups.DataAwsTimestreaminfluxdbDbBackupsBackupsOutputReference.getNumberListAttribute">getNumberListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.dataAwsTimestreaminfluxdbDbBackups.DataAwsTimestreaminfluxdbDbBackupsBackupsOutputReference.getNumberMapAttribute">getNumberMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.dataAwsTimestreaminfluxdbDbBackups.DataAwsTimestreaminfluxdbDbBackupsBackupsOutputReference.getStringAttribute">getStringAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.dataAwsTimestreaminfluxdbDbBackups.DataAwsTimestreaminfluxdbDbBackupsBackupsOutputReference.getStringMapAttribute">getStringMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.dataAwsTimestreaminfluxdbDbBackups.DataAwsTimestreaminfluxdbDbBackupsBackupsOutputReference.interpolationForAttribute">interpolationForAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.dataAwsTimestreaminfluxdbDbBackups.DataAwsTimestreaminfluxdbDbBackupsBackupsOutputReference.resolve">resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-aws.dataAwsTimestreaminfluxdbDbBackups.DataAwsTimestreaminfluxdbDbBackupsBackupsOutputReference.toString">toString</a></code> | Return a string representation of this resolvable object. |

---

##### `computeFqn` <a name="computeFqn" id="@cdktn/provider-aws.dataAwsTimestreaminfluxdbDbBackups.DataAwsTimestreaminfluxdbDbBackupsBackupsOutputReference.computeFqn"></a>

```typescript
public computeFqn(): string
```

##### `getAnyMapAttribute` <a name="getAnyMapAttribute" id="@cdktn/provider-aws.dataAwsTimestreaminfluxdbDbBackups.DataAwsTimestreaminfluxdbDbBackupsBackupsOutputReference.getAnyMapAttribute"></a>

```typescript
public getAnyMapAttribute(terraformAttribute: string): {[ key: string ]: any}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-aws.dataAwsTimestreaminfluxdbDbBackups.DataAwsTimestreaminfluxdbDbBackupsBackupsOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getBooleanAttribute` <a name="getBooleanAttribute" id="@cdktn/provider-aws.dataAwsTimestreaminfluxdbDbBackups.DataAwsTimestreaminfluxdbDbBackupsBackupsOutputReference.getBooleanAttribute"></a>

```typescript
public getBooleanAttribute(terraformAttribute: string): IResolvable
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-aws.dataAwsTimestreaminfluxdbDbBackups.DataAwsTimestreaminfluxdbDbBackupsBackupsOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getBooleanMapAttribute` <a name="getBooleanMapAttribute" id="@cdktn/provider-aws.dataAwsTimestreaminfluxdbDbBackups.DataAwsTimestreaminfluxdbDbBackupsBackupsOutputReference.getBooleanMapAttribute"></a>

```typescript
public getBooleanMapAttribute(terraformAttribute: string): {[ key: string ]: boolean}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-aws.dataAwsTimestreaminfluxdbDbBackups.DataAwsTimestreaminfluxdbDbBackupsBackupsOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getListAttribute` <a name="getListAttribute" id="@cdktn/provider-aws.dataAwsTimestreaminfluxdbDbBackups.DataAwsTimestreaminfluxdbDbBackupsBackupsOutputReference.getListAttribute"></a>

```typescript
public getListAttribute(terraformAttribute: string): string[]
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-aws.dataAwsTimestreaminfluxdbDbBackups.DataAwsTimestreaminfluxdbDbBackupsBackupsOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getNumberAttribute` <a name="getNumberAttribute" id="@cdktn/provider-aws.dataAwsTimestreaminfluxdbDbBackups.DataAwsTimestreaminfluxdbDbBackupsBackupsOutputReference.getNumberAttribute"></a>

```typescript
public getNumberAttribute(terraformAttribute: string): number
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-aws.dataAwsTimestreaminfluxdbDbBackups.DataAwsTimestreaminfluxdbDbBackupsBackupsOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getNumberListAttribute` <a name="getNumberListAttribute" id="@cdktn/provider-aws.dataAwsTimestreaminfluxdbDbBackups.DataAwsTimestreaminfluxdbDbBackupsBackupsOutputReference.getNumberListAttribute"></a>

```typescript
public getNumberListAttribute(terraformAttribute: string): number[]
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-aws.dataAwsTimestreaminfluxdbDbBackups.DataAwsTimestreaminfluxdbDbBackupsBackupsOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getNumberMapAttribute` <a name="getNumberMapAttribute" id="@cdktn/provider-aws.dataAwsTimestreaminfluxdbDbBackups.DataAwsTimestreaminfluxdbDbBackupsBackupsOutputReference.getNumberMapAttribute"></a>

```typescript
public getNumberMapAttribute(terraformAttribute: string): {[ key: string ]: number}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-aws.dataAwsTimestreaminfluxdbDbBackups.DataAwsTimestreaminfluxdbDbBackupsBackupsOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getStringAttribute` <a name="getStringAttribute" id="@cdktn/provider-aws.dataAwsTimestreaminfluxdbDbBackups.DataAwsTimestreaminfluxdbDbBackupsBackupsOutputReference.getStringAttribute"></a>

```typescript
public getStringAttribute(terraformAttribute: string): string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-aws.dataAwsTimestreaminfluxdbDbBackups.DataAwsTimestreaminfluxdbDbBackupsBackupsOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getStringMapAttribute` <a name="getStringMapAttribute" id="@cdktn/provider-aws.dataAwsTimestreaminfluxdbDbBackups.DataAwsTimestreaminfluxdbDbBackupsBackupsOutputReference.getStringMapAttribute"></a>

```typescript
public getStringMapAttribute(terraformAttribute: string): {[ key: string ]: string}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-aws.dataAwsTimestreaminfluxdbDbBackups.DataAwsTimestreaminfluxdbDbBackupsBackupsOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `interpolationForAttribute` <a name="interpolationForAttribute" id="@cdktn/provider-aws.dataAwsTimestreaminfluxdbDbBackups.DataAwsTimestreaminfluxdbDbBackupsBackupsOutputReference.interpolationForAttribute"></a>

```typescript
public interpolationForAttribute(property: string): IResolvable
```

###### `property`<sup>Required</sup> <a name="property" id="@cdktn/provider-aws.dataAwsTimestreaminfluxdbDbBackups.DataAwsTimestreaminfluxdbDbBackupsBackupsOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* string

---

##### `resolve` <a name="resolve" id="@cdktn/provider-aws.dataAwsTimestreaminfluxdbDbBackups.DataAwsTimestreaminfluxdbDbBackupsBackupsOutputReference.resolve"></a>

```typescript
public resolve(_context: IResolveContext): any
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-aws.dataAwsTimestreaminfluxdbDbBackups.DataAwsTimestreaminfluxdbDbBackupsBackupsOutputReference.resolve.parameter._context"></a>

- *Type:* cdktn.IResolveContext

---

##### `toString` <a name="toString" id="@cdktn/provider-aws.dataAwsTimestreaminfluxdbDbBackups.DataAwsTimestreaminfluxdbDbBackupsBackupsOutputReference.toString"></a>

```typescript
public toString(): string
```

Return a string representation of this resolvable object.

Returns a reversible string representation.


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-aws.dataAwsTimestreaminfluxdbDbBackups.DataAwsTimestreaminfluxdbDbBackupsBackupsOutputReference.property.creationStack">creationStack</a></code> | <code>string[]</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-aws.dataAwsTimestreaminfluxdbDbBackups.DataAwsTimestreaminfluxdbDbBackupsBackupsOutputReference.property.fqn">fqn</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.dataAwsTimestreaminfluxdbDbBackups.DataAwsTimestreaminfluxdbDbBackupsBackupsOutputReference.property.arn">arn</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.dataAwsTimestreaminfluxdbDbBackups.DataAwsTimestreaminfluxdbDbBackupsBackupsOutputReference.property.createdAt">createdAt</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.dataAwsTimestreaminfluxdbDbBackups.DataAwsTimestreaminfluxdbDbBackupsBackupsOutputReference.property.dbResourceId">dbResourceId</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.dataAwsTimestreaminfluxdbDbBackups.DataAwsTimestreaminfluxdbDbBackupsBackupsOutputReference.property.deploymentType">deploymentType</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.dataAwsTimestreaminfluxdbDbBackups.DataAwsTimestreaminfluxdbDbBackupsBackupsOutputReference.property.engineType">engineType</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.dataAwsTimestreaminfluxdbDbBackups.DataAwsTimestreaminfluxdbDbBackupsBackupsOutputReference.property.expiresAfter">expiresAfter</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.dataAwsTimestreaminfluxdbDbBackups.DataAwsTimestreaminfluxdbDbBackupsBackupsOutputReference.property.id">id</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.dataAwsTimestreaminfluxdbDbBackups.DataAwsTimestreaminfluxdbDbBackupsBackupsOutputReference.property.kmsKeyId">kmsKeyId</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.dataAwsTimestreaminfluxdbDbBackups.DataAwsTimestreaminfluxdbDbBackupsBackupsOutputReference.property.name">name</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.dataAwsTimestreaminfluxdbDbBackups.DataAwsTimestreaminfluxdbDbBackupsBackupsOutputReference.property.status">status</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.dataAwsTimestreaminfluxdbDbBackups.DataAwsTimestreaminfluxdbDbBackupsBackupsOutputReference.property.type">type</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.dataAwsTimestreaminfluxdbDbBackups.DataAwsTimestreaminfluxdbDbBackupsBackupsOutputReference.property.internalValue">internalValue</a></code> | <code><a href="#@cdktn/provider-aws.dataAwsTimestreaminfluxdbDbBackups.DataAwsTimestreaminfluxdbDbBackupsBackups">DataAwsTimestreaminfluxdbDbBackupsBackups</a></code> | *No description.* |

---

##### `creationStack`<sup>Required</sup> <a name="creationStack" id="@cdktn/provider-aws.dataAwsTimestreaminfluxdbDbBackups.DataAwsTimestreaminfluxdbDbBackupsBackupsOutputReference.property.creationStack"></a>

```typescript
public readonly creationStack: string[];
```

- *Type:* string[]

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `fqn`<sup>Required</sup> <a name="fqn" id="@cdktn/provider-aws.dataAwsTimestreaminfluxdbDbBackups.DataAwsTimestreaminfluxdbDbBackupsBackupsOutputReference.property.fqn"></a>

```typescript
public readonly fqn: string;
```

- *Type:* string

---

##### `arn`<sup>Required</sup> <a name="arn" id="@cdktn/provider-aws.dataAwsTimestreaminfluxdbDbBackups.DataAwsTimestreaminfluxdbDbBackupsBackupsOutputReference.property.arn"></a>

```typescript
public readonly arn: string;
```

- *Type:* string

---

##### `createdAt`<sup>Required</sup> <a name="createdAt" id="@cdktn/provider-aws.dataAwsTimestreaminfluxdbDbBackups.DataAwsTimestreaminfluxdbDbBackupsBackupsOutputReference.property.createdAt"></a>

```typescript
public readonly createdAt: string;
```

- *Type:* string

---

##### `dbResourceId`<sup>Required</sup> <a name="dbResourceId" id="@cdktn/provider-aws.dataAwsTimestreaminfluxdbDbBackups.DataAwsTimestreaminfluxdbDbBackupsBackupsOutputReference.property.dbResourceId"></a>

```typescript
public readonly dbResourceId: string;
```

- *Type:* string

---

##### `deploymentType`<sup>Required</sup> <a name="deploymentType" id="@cdktn/provider-aws.dataAwsTimestreaminfluxdbDbBackups.DataAwsTimestreaminfluxdbDbBackupsBackupsOutputReference.property.deploymentType"></a>

```typescript
public readonly deploymentType: string;
```

- *Type:* string

---

##### `engineType`<sup>Required</sup> <a name="engineType" id="@cdktn/provider-aws.dataAwsTimestreaminfluxdbDbBackups.DataAwsTimestreaminfluxdbDbBackupsBackupsOutputReference.property.engineType"></a>

```typescript
public readonly engineType: string;
```

- *Type:* string

---

##### `expiresAfter`<sup>Required</sup> <a name="expiresAfter" id="@cdktn/provider-aws.dataAwsTimestreaminfluxdbDbBackups.DataAwsTimestreaminfluxdbDbBackupsBackupsOutputReference.property.expiresAfter"></a>

```typescript
public readonly expiresAfter: string;
```

- *Type:* string

---

##### `id`<sup>Required</sup> <a name="id" id="@cdktn/provider-aws.dataAwsTimestreaminfluxdbDbBackups.DataAwsTimestreaminfluxdbDbBackupsBackupsOutputReference.property.id"></a>

```typescript
public readonly id: string;
```

- *Type:* string

---

##### `kmsKeyId`<sup>Required</sup> <a name="kmsKeyId" id="@cdktn/provider-aws.dataAwsTimestreaminfluxdbDbBackups.DataAwsTimestreaminfluxdbDbBackupsBackupsOutputReference.property.kmsKeyId"></a>

```typescript
public readonly kmsKeyId: string;
```

- *Type:* string

---

##### `name`<sup>Required</sup> <a name="name" id="@cdktn/provider-aws.dataAwsTimestreaminfluxdbDbBackups.DataAwsTimestreaminfluxdbDbBackupsBackupsOutputReference.property.name"></a>

```typescript
public readonly name: string;
```

- *Type:* string

---

##### `status`<sup>Required</sup> <a name="status" id="@cdktn/provider-aws.dataAwsTimestreaminfluxdbDbBackups.DataAwsTimestreaminfluxdbDbBackupsBackupsOutputReference.property.status"></a>

```typescript
public readonly status: string;
```

- *Type:* string

---

##### `type`<sup>Required</sup> <a name="type" id="@cdktn/provider-aws.dataAwsTimestreaminfluxdbDbBackups.DataAwsTimestreaminfluxdbDbBackupsBackupsOutputReference.property.type"></a>

```typescript
public readonly type: string;
```

- *Type:* string

---

##### `internalValue`<sup>Optional</sup> <a name="internalValue" id="@cdktn/provider-aws.dataAwsTimestreaminfluxdbDbBackups.DataAwsTimestreaminfluxdbDbBackupsBackupsOutputReference.property.internalValue"></a>

```typescript
public readonly internalValue: DataAwsTimestreaminfluxdbDbBackupsBackups;
```

- *Type:* <a href="#@cdktn/provider-aws.dataAwsTimestreaminfluxdbDbBackups.DataAwsTimestreaminfluxdbDbBackupsBackups">DataAwsTimestreaminfluxdbDbBackupsBackups</a>

---



